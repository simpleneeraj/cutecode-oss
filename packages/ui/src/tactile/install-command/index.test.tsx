import { readFileSync } from "node:fs";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";

import { CopyState, installCommand } from "./constants";
import { InstallCommand } from "./index";

function readAttribute(markup: string, tagPattern: RegExp, attribute: string) {
  const tag = markup.match(tagPattern)?.[0] ?? "";
  return tag.match(new RegExp(`${attribute}="([^"]*)"`))?.[1];
}

describe("InstallCommand", () => {
  it("names the package manager switch after its item", () => {
    const markup = renderToStaticMarkup(<InstallCommand item="@cutecode/button" />);

    expect(markup).toContain('aria-label="Package manager for @cutecode/button"');
  });

  it("describes the copy button with the command it copies", () => {
    const markup = renderToStaticMarkup(<InstallCommand item="@cutecode/button" />);
    const describedBy = readAttribute(markup, /<button[^>]*aria-live="polite"[^>]*>/, "aria-describedby");
    const codeId = readAttribute(markup, /<code[^>]*>/, "id");

    expect(describedBy).toBeDefined();
    expect(describedBy).toBe(codeId);
  });

  it("writes the copy labels in sentence case", () => {
    expect(installCommand.copyLabels[CopyState.Failed]).toBe("Copy failed");
  });

  it("resets the copied state without a timer", () => {
    const source = readFileSync(new URL("./index.tsx", import.meta.url), "utf8");

    expect(source).not.toContain("setTimeout");
    expect(source).toContain("onPointerLeave={resetCopyState}");
    expect(source).toContain("onBlur={resetCopyState}");
  });
});
