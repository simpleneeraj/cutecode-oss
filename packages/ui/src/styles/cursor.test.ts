import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { expect, it } from "vitest";

const globalsPath = fileURLToPath(new URL("./globals.css", import.meta.url));

const pointerTargets = [
  "button",
  '[role="button"]',
  '[role="tab"]',
  '[role="switch"]',
  '[role="checkbox"]',
  '[role="radio"]',
  '[role="option"]',
  '[role="menuitem"]',
  '[role="menuitemcheckbox"]',
  '[role="menuitemradio"]',
  "summary",
  "label[for]",
  "select",
  "a[href]",
];

function readRule(globals: string, cursor: string) {
  const declaration = globals.indexOf(`cursor: ${cursor};`);
  const selectorStart = globals.lastIndexOf(":where(", declaration);
  return globals.slice(selectorStart, declaration);
}

it("ships a zero-specificity pointer cursor for every interactive element", () => {
  const globals = readFileSync(globalsPath, "utf8");
  const pointerRule = readRule(globals, "pointer");
  expect(pointerRule.startsWith(":where(")).toBe(true);
  for (const target of pointerTargets) {
    expect(pointerRule).toContain(target);
  }
});
