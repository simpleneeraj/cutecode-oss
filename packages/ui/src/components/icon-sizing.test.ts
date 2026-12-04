import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const componentsRoot = fileURLToPath(new URL(".", import.meta.url));

const iconRules = {
  pointerEvents: /\[&[_>]svg\]:pointer-events-none/,
  shrink: /\[&[_>]svg\]:shrink-0/,
  parentSize: /\[&[_>]svg:not\(\[class\*='size-'\]\)\]:size-/,
};

const iconParts = [
  { file: "button.tsx", part: "button", anchor: "hit-area relative inline-flex shrink-0 press items-center" },
  { file: "badge.tsx", part: "badge", anchor: "relative inline-flex shrink-0 items-center justify-center gap-1" },
  { file: "toggle.tsx", part: "toggle", anchor: "hit-area relative inline-flex shrink-0 press items-center" },
  { file: "toolbar.tsx", part: "toolbar button", anchor: "hit-area relative inline-flex shrink-0 press items-center" },
  { file: "tabs.tsx", part: "tab", anchor: "hit-area relative flex shrink-0 grow items-center" },
  { file: "segmented-control.tsx", part: "segment", anchor: "hit-area relative inline-flex shrink-0 items-center" },
  {
    file: "menu-classes.ts",
    part: "menu item",
    anchor: "flex min-h-row cursor-default items-center gap-2 rounded-item px-row-inset py-1",
  },
  {
    file: "menu-classes.ts",
    part: "menu checkbox and radio item",
    anchor: "in-data-[side=none]:min-w-anchor-inset data-disabled",
  },
  { file: "menu-classes.ts", part: "menu sub trigger", anchor: "data-popup-open:bg-foreground/7" },
  { file: "select.tsx", part: "select trigger", anchor: "hit-area relative inline-flex min-h-control-medium" },
  { file: "select.tsx", part: "select item", anchor: "grid min-h-row grid-cols-[1rem_minmax(0,1fr)]" },
  { file: "combobox-classes.ts", part: "combobox item", anchor: "grid min-h-row grid-cols-[1rem_minmax(0,1fr)]" },
  { file: "combobox-classes.ts", part: "combobox chip", anchor: "flex items-center rounded-density-control bg-secondary" },
  { file: "combobox-classes.ts", part: "combobox chip remove", anchor: "hit-area relative h-full shrink-0" },
  {
    file: "autocomplete.tsx",
    part: "autocomplete item",
    anchor: "flex min-h-row items-center gap-2 rounded-density-control",
  },
  { file: "input-group.tsx", part: "input group addon", anchor: "flex cursor-text items-center gap-2" },
  { file: "drawer-classes.ts", part: "drawer row", anchor: "relative flex min-h-row w-full cursor-default" },
  { file: "breadcrumb.tsx", part: "breadcrumb item", anchor: "inline-flex items-center gap-1.5" },
  { file: "number-field.tsx", part: "number field stepper", anchor: "hit-area relative flex aspect-square" },
  { file: "sidebar-menu.tsx", part: "sidebar menu button", anchor: "hit-area relative flex h-control-medium" },
  { file: "sidebar-menu.tsx", part: "sidebar group label", anchor: "flex h-8 shrink-0 items-center gap-2" },
  {
    file: "sidebar-menu.tsx",
    part: "sidebar group and menu action",
    anchor: "hit-area absolute flex size-6 items-center",
  },
  { file: "sidebar-menu.tsx", part: "sidebar menu sub button", anchor: "hit-area relative flex h-control-small" },
];

function findClassString(file: string, anchor: string) {
  const source = readFileSync(`${componentsRoot}${file}`, "utf8");
  const classStrings = source.match(/"[^"\n]*"|`[^`]*`/g) ?? [];
  return classStrings.find((classString) => classString.includes(anchor));
}

describe("icon sizing from the parent", () => {
  it.each(iconParts)("$part sizes, pins and ignores pointer events on unsized icons", ({ file, anchor }) => {
    const classString = findClassString(file, anchor);
    expect(classString).toBeDefined();
    expect(classString).toMatch(iconRules.pointerEvents);
    expect(classString).toMatch(iconRules.shrink);
    expect(classString).toMatch(iconRules.parentSize);
  });
});
