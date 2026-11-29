import { describe, expect, it } from "vitest";

import { KeyPlatform } from "../keyboard/shortcuts";
import { createTestContext } from "../testing";
import { boundCommands, comboOf, matchCommand, pluginShortcutGroups, reservedKeys } from "./commands";
import { definePlugin } from "./define-plugin";
import type { ActivePlugin } from "./types";

const plugin = definePlugin(() => ({
  manifest: { id: "acme.weather", name: "Weather", version: "1.0.0", apiVersion: 1, capabilities: [] },
  contributes: {
    commands: [{ id: "toggle", label: "toggle", keys: ["mod", "shift", "w"], run: () => undefined }],
    messages: { en: { toggle: "Toggle forecast" } },
  },
}))();

const active: ActivePlugin = { plugin, context: createTestContext(plugin).context, contributes: plugin.contributes, capabilities: new Set() };
const commands = boundCommands([active]);
const keyInput = { key: "W", metaKey: false, ctrlKey: false, shiftKey: true, altKey: false };

describe("plugin commands", () => {
  it("maps mod to Command on a Mac and Ctrl elsewhere", () => {
    expect(matchCommand({ ...keyInput, metaKey: true }, commands, KeyPlatform.Mac)?.contribution.id).toBe("toggle");
    expect(matchCommand({ ...keyInput, ctrlKey: true }, commands, KeyPlatform.Mac)).toBeNull();
    expect(matchCommand({ ...keyInput, ctrlKey: true }, commands, KeyPlatform.Other)?.contribution.id).toBe("toggle");
  });

  it("lists one shortcut group per plugin", () => {
    expect(pluginShortcutGroups(commands, KeyPlatform.Mac)).toEqual([
      { title: "Weather", rows: [{ label: "Toggle forecast", keys: ["⌘", "⇧", "W"] }] },
    ]);
  });

  it("knows the built-in keys and leaves Mod+K to a quick add plugin", () => {
    expect(reservedKeys).toContain(comboOf(["Mod", "D"]));
    expect(reservedKeys).not.toContain(comboOf(["Mod", "K"]));
    expect(reservedKeys).not.toContain(comboOf(["mod", "shift", "w"]));
  });

  it("never lets a plugin take a built-in key", () => {
    const taker = definePlugin(() => ({
      manifest: { id: "acme.taker", name: "Taker", version: "1.0.0", apiVersion: 1, capabilities: [] },
      contributes: { commands: [{ id: "new", label: "new", keys: ["n"], run: () => undefined }] },
    }))();
    const bound = boundCommands([{ plugin: taker, context: createTestContext(taker).context, contributes: taker.contributes, capabilities: new Set() }]);
    expect(matchCommand({ ...keyInput, key: "n", shiftKey: false }, bound, KeyPlatform.Mac)).toBeNull();
  });
});
