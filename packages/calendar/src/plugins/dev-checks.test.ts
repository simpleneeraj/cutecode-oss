import { describe, expect, it } from "vitest";

import { PluginCapability } from "./capabilities";
import { definePlugin } from "./define-plugin";
import { PluginIssueKind, checkPlugins } from "./dev-checks";
import { defineFirstPartyPlugin } from "./first-party";
import type { PluginContributes, PluginManifest } from "./types";
import { calendarVersion } from "./version";

const load = () => Promise.resolve({ default: () => null });

const make = definePlugin((manifest: Partial<PluginManifest>, contributes: PluginContributes = {}) => ({
  manifest: { id: "acme.a", name: "A", version: "1.0.0", apiVersion: 1, capabilities: [], ...manifest },
  contributes,
}));

function kindsOf(...plugins: ReturnType<typeof make>[]) {
  return checkPlugins({ plugins, calendarVersion, appFields: [{ name: "room", label: "Room" }] }).map((found) => found.kind);
}

describe("checkPlugins", () => {
  it("passes a clean plugin", () => {
    expect(kindsOf(make({ requires: { calendar: ">=1.0 <2" } }))).toEqual([]);
  });

  it("finds duplicate plugin ids", () => {
    expect(kindsOf(make({}), make({}))).toContain(PluginIssueKind.DuplicateId);
  });

  it("finds duplicate contribution ids", () => {
    const toolbar = [{ id: "x", load }, { id: "x", load }];
    expect(kindsOf(make({ capabilities: [PluginCapability.UiToolbar] }, { toolbar }))).toEqual([PluginIssueKind.DuplicateContributionId]);
  });

  it("finds an api version mismatch", () => {
    expect(kindsOf(make({ apiVersion: 2 }))).toEqual([PluginIssueKind.ApiVersionMismatch]);
  });

  it("finds a missing required plugin", () => {
    expect(kindsOf(make({ requires: { plugins: ["cutecode.time-zones"] } }))).toEqual([PluginIssueKind.MissingRequiredPlugin]);
  });

  it("finds a calendar version mismatch", () => {
    expect(kindsOf(make({ requires: { calendar: ">=2" } }))).toEqual([PluginIssueKind.CalendarVersionMismatch]);
  });

  it("finds conflicts", () => {
    expect(kindsOf(make({ conflicts: ["acme.b"] }), make({ id: "acme.b" }))).toEqual([PluginIssueKind.Conflict]);
  });

  it("finds capability misuse", () => {
    expect(kindsOf(make({}, { panel: [{ id: "p", load }] }))).toEqual([PluginIssueKind.CapabilityMisuse]);
  });

  it("finds reserved shortcuts", () => {
    const commands = [{ id: "c", label: "c", keys: ["mod", "d"], run: () => undefined }];
    expect(kindsOf(make({ capabilities: [PluginCapability.Commands] }, { commands }))).toEqual([PluginIssueKind.ReservedShortcut]);
  });

  it("finds field collisions", () => {
    const editorFields = [{ name: "room", label: "Room" }];
    expect(kindsOf(make({ capabilities: [PluginCapability.UiEditor] }, { editorFields }))).toEqual([PluginIssueKind.FieldCollision]);
  });

  it("reports invalid settings", () => {
    const invalid = definePlugin(() => ({
      manifest: { id: "acme.s", name: "S", version: "1.0.0", apiVersion: 1, capabilities: [] },
      settings: {
        schema: { "~standard": { version: 1, vendor: "t", validate: () => ({ issues: [{ message: "bad" }] }) } },
        defaults: {},
      },
    }))();
    expect(checkPlugins({ plugins: [invalid], calendarVersion }).map((found) => found.kind)).toEqual([PluginIssueKind.InvalidSettings]);
  });

  it("finds a plugin missing from a given allowlist, without capability misuse noise", () => {
    const plugin = make({ capabilities: [PluginCapability.UiPanel] }, { panel: [{ id: "p", load }] });
    const allowlist = { "acme.other": [PluginCapability.UiPanel] };
    expect(checkPlugins({ plugins: [plugin], calendarVersion, allowlist }).map((found) => found.kind)).toEqual([
      PluginIssueKind.UnlistedPlugin,
    ]);
  });

  it("finds a first-party mark on a plugin that is not a CuteCode plugin", () => {
    const marked = defineFirstPartyPlugin((id: string) => ({
      manifest: { id, name: "M", version: "1.0.0", apiVersion: 1, capabilities: [] },
    }));
    const kindsFor = (id: string) => checkPlugins({ plugins: [marked(id)], calendarVersion }).map((found) => found.kind);
    expect(kindsFor("acme.m")).toEqual([PluginIssueKind.UnknownFirstParty]);
    expect(kindsFor("cutecode.time-zones")).toEqual([]);
  });

  it("warns when a calendar prop needs an engine hook no plugin gives", () => {
    const needs = { secondaryZoneOf: true, rule: true };
    const found = checkPlugins({ plugins: [make({})], calendarVersion, needs });
    expect(found.map((issue) => [issue.kind, issue.pluginId])).toEqual([
      [PluginIssueKind.MissingPlugin, "calendar"],
      [PluginIssueKind.MissingPlugin, "calendar"],
    ]);
    const engine = { secondaryZoneOf: (timeZone: string) => ({ timeZone, marksOf: () => [] }), rule: { parse: () => undefined, format: () => "" } };
    const served = make({ id: "cutecode.e", capabilities: [PluginCapability.Engine] }, { engine });
    const allowlist = { "cutecode.e": [PluginCapability.Engine] };
    expect(checkPlugins({ plugins: [served], calendarVersion, needs, allowlist })).toEqual([]);
  });
});

