import { describe, expect, it, vi } from "vitest";

import type { CalendarEventChange } from "../calendar/props";
import { createTestContext } from "../testing";
import { ChangeScope, ChangeSource, ViewKind } from "../types";
import { PluginCapability } from "./capabilities";
import { definePlugin } from "./define-plugin";
import { hasChangeHooks, runAfterChange, runBeforeChange, runRangeLoad } from "./hooks";
import type { ActivePlugin, PluginHooks } from "./types";

const withHooks = definePlugin((id: string, hooks: PluginHooks) => ({
  manifest: { id, name: id, version: "1.0.0", apiVersion: 1, capabilities: [] },
  hooks,
}));

const readWrite = [PluginCapability.EventsRead, PluginCapability.EventsWrite];

function activeOf(id: string, hooks: PluginHooks, capabilities: PluginCapability[] = readWrite): ActivePlugin {
  const plugin = withHooks(id, hooks);
  return { plugin, context: createTestContext(plugin).context, contributes: plugin.contributes, capabilities: new Set(capabilities) };
}

const event = { id: "1", title: "Standup", start: "2026-11-23T09:00", end: "2026-11-23T09:15", allDay: false };
const change: CalendarEventChange = {
  event,
  previous: event,
  originalStart: event.start,
  scope: ChangeScope.All,
  source: ChangeSource.Drag,
};

describe("runBeforeChange", () => {
  it("stops at the first denial", async () => {
    const later = vi.fn(() => ({ allow: true }));
    const verdict = await runBeforeChange(
      [activeOf("a", { beforeChange: () => ({ allow: false, reason: "Locked" }) }), activeOf("b", { beforeChange: later })],
      change,
    );
    expect(verdict).toEqual({ allow: false, reason: "Locked" });
    expect(later).not.toHaveBeenCalled();
  });

  it("treats a throwing hook as allowed and logs it", async () => {
    const error = vi.spyOn(console, "error").mockImplementation(() => undefined);
    const throwing = activeOf("a", {
      beforeChange: () => {
        throw new Error("broken");
      },
    });
    await expect(runBeforeChange([throwing], change)).resolves.toEqual({ allow: true });
    expect(error).toHaveBeenCalledOnce();
    error.mockRestore();
  });

  it("allows a change when a plain script hook returns nothing", async () => {
    const silent = activeOf("a", { beforeChange: () => JSON.parse("null") });
    await expect(runBeforeChange([silent], change)).resolves.toEqual({ allow: true });
  });

  it("awaits async hooks", async () => {
    const slow = activeOf("a", { beforeChange: async () => ({ allow: false }) });
    await expect(runBeforeChange([slow], change)).resolves.toEqual({ allow: false });
  });
});

describe("runAfterChange", () => {
  it("runs each hook once", () => {
    const after = vi.fn();
    runAfterChange([activeOf("a", { afterChange: after }), activeOf("b", {})], change);
    expect(after).toHaveBeenCalledOnce();
  });
});

describe("hook capabilities", () => {
  it("skips hooks a plugin has no capability for", async () => {
    const before = vi.fn(() => ({ allow: false }));
    const after = vi.fn();
    const load = vi.fn();
    const bare = activeOf("a", { beforeChange: before, afterChange: after, onRangeLoad: load }, []);
    await expect(runBeforeChange([bare], change)).resolves.toEqual({ allow: true });
    runAfterChange([bare], change);
    runRangeLoad([bare], { start: new Date(0), end: new Date(1), startStr: "", endStr: "", view: ViewKind.Week, timeZone: "UTC" });
    expect([before, after, load].map((hook) => hook.mock.calls.length)).toEqual([0, 0, 0]);
    expect(hasChangeHooks([bare])).toBe(false);
  });

  it("runs beforeChange with events.write and afterChange with events.read", async () => {
    const before = vi.fn(() => ({ allow: false }));
    const after = vi.fn();
    const writer = activeOf("w", { beforeChange: before, afterChange: after }, [PluginCapability.EventsWrite]);
    await expect(runBeforeChange([writer], change)).resolves.toEqual({ allow: false });
    runAfterChange([writer], change);
    expect(after).not.toHaveBeenCalled();
    const reader = activeOf("r", { afterChange: after }, [PluginCapability.EventsRead]);
    runAfterChange([reader], change);
    expect(after).toHaveBeenCalledOnce();
  });
});
