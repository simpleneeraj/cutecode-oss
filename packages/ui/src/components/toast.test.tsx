import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

function readToastStackCss() {
  const utilities = readFileSync(new URL("../styles/utilities.css", import.meta.url), "utf8");
  const start = utilities.indexOf("@utility toast-stack {");
  return utilities.slice(start, utilities.indexOf("\n}\n", start));
}

describe("toast-stack motion", () => {
  const css = readToastStackCss();

  it("slides only when motion is allowed and fades in place otherwise", () => {
    expect(css).toContain("@variant motion-safe {");
    expect(css).toContain("@variant motion-reduce {");
  });

  it("leaves a top toast upward when it times out", () => {
    expect(css).toContain(
      '&[data-position*="top"][data-ending-style]:not([data-limited]):not([data-swipe-direction]) {\n      transform: translateY(calc(-100% - var(--toast-inset)));',
    );
  });
});
