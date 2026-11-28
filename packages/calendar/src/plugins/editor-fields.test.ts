import { describe, expect, it } from "vitest";

import { createTestContext } from "../testing";
import { EventFieldKind } from "../types";
import { definePlugin } from "./define-plugin";
import { mergedEventFields } from "./editor-fields";
import type { ActivePlugin, PluginEditorField } from "./types";

const withFields = definePlugin((id: string, editorFields: PluginEditorField[]) => ({
  manifest: { id, name: id, version: "1.0.0", apiVersion: 1, capabilities: [] },
  contributes: { editorFields },
}));

function activeOf(id: string, fields: PluginEditorField[]): ActivePlugin {
  const plugin = withFields(id, fields);
  return { plugin, context: createTestContext(plugin).context, contributes: plugin.contributes, capabilities: new Set() };
}

describe("mergedEventFields", () => {
  it("puts app fields first, then ordered plugin fields, and the app wins on a clash", () => {
    const merged = mergedEventFields(
      [{ name: "room", label: "Room" }],
      [
        activeOf("a", [{ name: "outdoor", label: "Outdoor", kind: EventFieldKind.Switch, order: 20 }, { name: "room", label: "Plugin room" }]),
        activeOf("b", [{ name: "mood", label: "Mood", order: 10 }]),
      ],
    );
    expect(merged.fields.map((field) => field.name)).toEqual(["room", "mood", "outdoor"]);
    expect(merged.fields[0]?.label).toBe("Room");
    expect(merged.collisions).toEqual([{ pluginId: "a", name: "room" }]);
  });
});
