import { describe, expect, it } from "vitest";
import { TextDirection } from "../types";
import { KeyPlatform, platformOf, shortcutGroups } from "./shortcuts";

function rowOf(platform: KeyPlatform, label: string) {
  return shortcutGroups({ platform })
    .flatMap((group) => group.rows)
    .find((row) => row.label === label);
}

describe("platformOf", () => {
  it("reads Apple platforms from the user agent", () => {
    expect(platformOf("Mozilla/5.0 (Macintosh; Intel Mac OS X 15_0)")).toBe(KeyPlatform.Mac);
    expect(platformOf("Mozilla/5.0 (iPhone; CPU iPhone OS 19_0)")).toBe(KeyPlatform.Mac);
    expect(platformOf("Mozilla/5.0 (Windows NT 10.0; Win64; x64)")).toBe(KeyPlatform.Other);
  });
});

describe("shortcutGroups", () => {
  it("lists every spec shortcut once per group", () => {
    const groups = shortcutGroups({ platform: KeyPlatform.Mac });
    expect(groups.map((group) => group.title)).toEqual(["Navigate", "Events", "Move with the keyboard", "General"]);
    expect(groups.flatMap((group) => group.rows)).toHaveLength(18);
  });

  it("lists Quick add only when a quick add handler exists", () => {
    const rowsOf = (hasQuickAdd: boolean) =>
      shortcutGroups({ platform: KeyPlatform.Mac, hasQuickAdd }).flatMap((group) => group.rows);
    expect(rowsOf(false).find((row) => row.label === "Quick add")).toBeUndefined();
    expect(rowsOf(true).find((row) => row.label === "Quick add")?.keys).toEqual(["⌘", "K"]);
  });

  it("lists Mod+K once when a plugin command takes it", () => {
    const extra = [{ title: "Quick add", rows: [{ label: "Quick add", keys: ["⌘", "K"] }] }];
    const rows = shortcutGroups({ platform: KeyPlatform.Mac, extra }).flatMap((group) => group.rows);
    expect(rows.filter((row) => row.keys.join("+") === "⌘+K")).toHaveLength(1);
  });

  it("uses Command glyphs on a Mac and Ctrl elsewhere", () => {
    expect(rowOf(KeyPlatform.Mac, "Undo")?.keys).toEqual(["⌘", "Z"]);
    expect(rowOf(KeyPlatform.Other, "Undo")?.keys).toEqual(["Ctrl", "Z"]);
    expect(rowOf(KeyPlatform.Other, "Drop")?.keys).toEqual(["Enter"]);
  });

  it("lists the previous key first in right to left layouts", () => {
    const rows = shortcutGroups({ platform: KeyPlatform.Mac, direction: TextDirection.RightToLeft }).flatMap(
      (group) => group.rows,
    );
    expect(rows.find((row) => row.label === "Previous or next day")?.keys).toEqual(["→", "←"]);
    expect(rows.find((row) => row.label === "Previous or next week")?.keys).toEqual(["⇧", "→", "←"]);
  });

  it("adds plugin groups after the built-in ones", () => {
    const extra = [{ title: "Weather", rows: [{ label: "Toggle forecast", keys: ["⌘", "⇧", "W"] }] }];
    const groups = shortcutGroups({ platform: KeyPlatform.Mac, extra });
    expect(groups.at(-1)).toEqual(extra[0]);
    expect(groups).toHaveLength(5);
  });
});
