import { describe, expect, it, vi } from "vitest";

import type { CalendarEventChange } from "../calendar/props";
import { createTestContext } from "../testing";
import { ChangeScope, ChangeSource } from "../types";
import { definePlugin } from "./define-plugin";
import { runAfterChange, runBeforeChange } from "./hooks";
import type { ActivePlugin, PluginHooks } from "./types";

const withHooks = definePlugin((id: string, hooks: PluginHooks) => ({
  manifest: { id, name: id, version: "1.0.0", apiVersion: 1, capabilities: [] },
  hooks,
}));

function activeOf(id: string, hooks: PluginHooks): ActivePlugin {
  const plugin = withHooks(id, hooks);
  return { plugin, context: createTestContext(plugin).context, contributes: plugin.contributes, capabilities: new Set() };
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
