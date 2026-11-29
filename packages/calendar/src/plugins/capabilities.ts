import { isFirstPartyPlugin } from "./first-party-marks";
import { ContributionKind, type CalendarPlugin, type PluginContributes, type PluginId, type PluginManifest } from "./types";

export enum PluginCapability {
  EventsRead = "events.read",
  EventsWrite = "events.write",
  Network = "network",
  Storage = "storage",
  UiToolbar = "ui.toolbar",
  UiPanel = "ui.panel",
  UiEvent = "ui.event",
  UiView = "ui.view",
  UiEditor = "ui.editor",
  Commands = "commands",
  Sources = "sources",
  Engine = "engine",
}

export type PluginAllowlist = Record<PluginId, PluginCapability[]>;

export const contributionCapabilities: Record<ContributionKind, PluginCapability> = {
  [ContributionKind.View]: PluginCapability.UiView,
  [ContributionKind.Toolbar]: PluginCapability.UiToolbar,
  [ContributionKind.Panel]: PluginCapability.UiPanel,
  [ContributionKind.Decoration]: PluginCapability.UiEvent,
  [ContributionKind.EventAction]: PluginCapability.UiEvent,
  [ContributionKind.SlotAction]: PluginCapability.UiEditor,
  [ContributionKind.Command]: PluginCapability.Commands,
  [ContributionKind.EditorField]: PluginCapability.UiEditor,
  [ContributionKind.Source]: PluginCapability.Sources,
  [ContributionKind.Engine]: PluginCapability.Engine,
};

function declaredAndAllowed(manifest: PluginManifest, allowlist: PluginAllowlist | undefined): PluginCapability[] {
  const isOpen = allowlist === undefined;
  if (isOpen) {
    return manifest.capabilities;
  }
  const allowed = allowlist[manifest.id] ?? [];
  return manifest.capabilities.filter((capability) => allowed.includes(capability));
}

export function effectiveCapabilities(manifest: PluginManifest, allowlist?: PluginAllowlist): Set<PluginCapability> {
  const isEngineAllowlisted = allowlist?.[manifest.id]?.includes(PluginCapability.Engine) ?? false;
  const granted = declaredAndAllowed(manifest, allowlist);
  return new Set(granted.filter((capability) => capability !== PluginCapability.Engine || isEngineAllowlisted));
}

export function capabilitiesOf(plugin: CalendarPlugin, allowlist?: PluginAllowlist): Set<PluginCapability> {
  const isTrusted = isFirstPartyPlugin(plugin);
  return isTrusted ? new Set(declaredAndAllowed(plugin.manifest, allowlist)) : effectiveCapabilities(plugin.manifest, allowlist);
}

function keptIf<Value>(capabilities: Set<PluginCapability>, kind: ContributionKind, value: Value): Value | undefined {
  return capabilities.has(contributionCapabilities[kind]) ? value : undefined;
}

export function allowedContributions<Settings>(
  plugin: CalendarPlugin<Settings>,
  capabilities: Set<PluginCapability>,
): PluginContributes<Settings> {
  const { views, toolbar, panel, eventDecorations, actions, commands, editorFields, sources, messages, engine } =
    plugin.contributes;
  return {
    views: keptIf(capabilities, ContributionKind.View, views),
    toolbar: keptIf(capabilities, ContributionKind.Toolbar, toolbar),
    panel: keptIf(capabilities, ContributionKind.Panel, panel),
    eventDecorations: keptIf(capabilities, ContributionKind.Decoration, eventDecorations),
    actions: {
      event: keptIf(capabilities, ContributionKind.EventAction, actions?.event),
      slot: keptIf(capabilities, ContributionKind.SlotAction, actions?.slot),
    },
    commands: keptIf(capabilities, ContributionKind.Command, commands),
    editorFields: keptIf(capabilities, ContributionKind.EditorField, editorFields),
    sources: keptIf(capabilities, ContributionKind.Source, sources),
    messages,
    engine: keptIf(capabilities, ContributionKind.Engine, engine),
  };
}
