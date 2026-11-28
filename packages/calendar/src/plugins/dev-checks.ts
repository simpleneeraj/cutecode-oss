import type { EventField } from "../types";
import { contributionCapabilities, effectiveCapabilities, type PluginAllowlist } from "./capabilities";
import { comboOf, reservedKeys } from "./commands";
import { satisfiesRange } from "./semver";
import { ContributionKind, type CalendarPlugin, type PluginContributes } from "./types";
import { pluginApiVersion } from "./version";

export enum PluginIssueKind {
  DuplicateId = "duplicateId",
  DuplicateContributionId = "duplicateContributionId",
  ApiVersionMismatch = "apiVersionMismatch",
  MissingRequiredPlugin = "missingRequiredPlugin",
  CalendarVersionMismatch = "calendarVersionMismatch",
  Conflict = "conflict",
  CapabilityMisuse = "capabilityMisuse",
  ReservedShortcut = "reservedShortcut",
  FieldCollision = "fieldCollision",
  InvalidSettings = "invalidSettings",
  MissingPlugin = "missingPlugin",
}

export type PluginIssue = {
  kind: PluginIssueKind;
  pluginId: string;
  detail: string;
};

export type EngineNeeds = {
  secondaryZoneOf: boolean;
  rule: boolean;
};

export type PluginCheckInput = {
  plugins: CalendarPlugin[];
  calendarVersion: string;
  appFields?: EventField[];
  allowlist?: PluginAllowlist;
  needs?: EngineNeeds;
};

const calendarIssueId = "calendar";

const missingPluginCopy = {
  secondaryZoneOf: "secondaryTimeZone needs a plugin with engine.secondaryZoneOf, such as timeZones()",
  rule: "a text rrule needs a plugin with engine.rule, such as repeatRules()",
};

type ContributionIds = Partial<Record<ContributionKind, string[]>>;

function contributionIdsOf(contributes: PluginContributes): ContributionIds {
  const idsOf = (items: { id: string }[] | undefined) => items?.map((item) => item.id);
  return {
    [ContributionKind.View]: idsOf(contributes.views),
    [ContributionKind.Toolbar]: idsOf(contributes.toolbar),
    [ContributionKind.Panel]: idsOf(contributes.panel),
    [ContributionKind.Decoration]: idsOf(contributes.eventDecorations),
    [ContributionKind.EventAction]: idsOf(contributes.actions?.event),
    [ContributionKind.SlotAction]: idsOf(contributes.actions?.slot),
    [ContributionKind.Command]: idsOf(contributes.commands),
    [ContributionKind.EditorField]: contributes.editorFields?.map((field) => field.name),
    [ContributionKind.Source]: idsOf(contributes.sources),
    [ContributionKind.Engine]: contributes.engine === undefined ? undefined : [ContributionKind.Engine],
  };
}

function issue(kind: PluginIssueKind, pluginId: string, detail: string): PluginIssue {
  return { kind, pluginId, detail };
}

function duplicates(values: string[]): string[] {
  return [...new Set(values.filter((value, index) => values.indexOf(value) !== index))];
}

function manifestIssues(plugin: CalendarPlugin, input: PluginCheckInput): PluginIssue[] {
  const { id, apiVersion, requires, conflicts } = plugin.manifest;
  const present = new Set(input.plugins.map((candidate) => candidate.manifest.id));
  const issues = (requires?.plugins ?? [])
    .filter((required) => !present.has(required))
    .map((required) => issue(PluginIssueKind.MissingRequiredPlugin, id, required));
  (conflicts ?? [])
    .filter((conflict) => present.has(conflict))
    .forEach((conflict) => issues.push(issue(PluginIssueKind.Conflict, id, conflict)));
  if (apiVersion !== pluginApiVersion) {
    issues.push(issue(PluginIssueKind.ApiVersionMismatch, id, `apiVersion ${apiVersion}, calendar ${pluginApiVersion}`));
  }
  const isCalendarMismatch = requires?.calendar !== undefined && !satisfiesRange(input.calendarVersion, requires.calendar);
  if (isCalendarMismatch) {
    issues.push(issue(PluginIssueKind.CalendarVersionMismatch, id, `${requires?.calendar} vs ${input.calendarVersion}`));
  }
  return issues;
}

function contributionIssues(plugin: CalendarPlugin, input: PluginCheckInput): PluginIssue[] {
  const { id } = plugin.manifest;
  const granted = effectiveCapabilities(plugin.manifest, input.allowlist);
  const idsByKind = contributionIdsOf(plugin.contributes);
  return Object.values(ContributionKind).flatMap((kind) => {
    const ids = idsByKind[kind] ?? [];
    const capability = contributionCapabilities[kind];
    const isMisused = ids.length > 0 && !granted.has(capability);
    const found = duplicates(ids).map((duplicate) => issue(PluginIssueKind.DuplicateContributionId, id, `${kind}:${duplicate}`));
    return isMisused ? [...found, issue(PluginIssueKind.CapabilityMisuse, id, `${kind} needs ${capability}`)] : found;
  });
}

function commandIssues(plugin: CalendarPlugin): PluginIssue[] {
  const reserved = new Set(reservedKeys);
  return (plugin.contributes.commands ?? [])
    .filter((command) => reserved.has(comboOf(command.keys)))
    .map((command) => issue(PluginIssueKind.ReservedShortcut, plugin.manifest.id, `${command.id}: ${command.keys.join("+")}`));
}

function fieldIssues(plugin: CalendarPlugin, taken: Set<string>): PluginIssue[] {
  return (plugin.contributes.editorFields ?? []).flatMap((field) => {
    const isTaken = taken.has(field.name);
    taken.add(field.name);
    return isTaken ? [issue(PluginIssueKind.FieldCollision, plugin.manifest.id, field.name)] : [];
  });
}

function settingsIssues(plugin: CalendarPlugin): PluginIssue[] {
  return plugin.settingsIssues.map((found) => issue(PluginIssueKind.InvalidSettings, plugin.manifest.id, found.message));
}

function engineIssues(input: PluginCheckInput): PluginIssue[] {
  const { needs } = input;
  if (needs === undefined) {
    return [];
  }
  const engines = input.plugins.flatMap((plugin) => (plugin.contributes.engine === undefined ? [] : [plugin.contributes.engine]));
  const hasZones = engines.some((engine) => engine.secondaryZoneOf !== undefined);
  const hasRule = engines.some((engine) => engine.rule !== undefined);
  const missing = [
    needs.secondaryZoneOf && !hasZones ? [missingPluginCopy.secondaryZoneOf] : [],
    needs.rule && !hasRule ? [missingPluginCopy.rule] : [],
  ];
  return missing.flat().map((detail) => issue(PluginIssueKind.MissingPlugin, calendarIssueId, detail));
}

export function checkPlugins(input: PluginCheckInput): PluginIssue[] {
  const ids = input.plugins.map((plugin) => plugin.manifest.id);
  const taken = new Set((input.appFields ?? []).map((field) => field.name));
  const issues = [...duplicates(ids).map((id) => issue(PluginIssueKind.DuplicateId, id, id)), ...engineIssues(input)];
  for (const plugin of input.plugins) {
    issues.push(
      ...manifestIssues(plugin, input),
      ...contributionIssues(plugin, input),
      ...commandIssues(plugin),
      ...fieldIssues(plugin, taken),
      ...settingsIssues(plugin),
    );
  }
  return issues;
}
