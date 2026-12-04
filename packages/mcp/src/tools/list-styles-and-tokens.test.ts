import { describe, expect, it } from "vitest";
import { mockSite } from "../mock-site.js";
import { listStylesAndTokens } from "./list-styles-and-tokens.js";

const style = {
  description: "CuteCode tokens, theme, utilities and base styles for Tailwind CSS v4.",
  css: {
    '@import "./cutecode.css"': {},
    ":root": { "--background": "#f5f5f5", "--radius": "1rem" },
    ".dark": { "--background": "#000000" },
  },
  files: [{ path: "styles/cutecode.css", content: "@utility glass {\n}\n@utility squircle {\n}\n@utility glass {\n}" }],
};

describe("list_styles_and_tokens", () => {
  it("lists light and dark tokens and utilities", async () => {
    const { site } = mockSite({ "/r/style.json": style });
    const text = await listStylesAndTokens(site);
    expect(text).toContain("## Tokens in `:root` (2)\n--background: #f5f5f5\n--radius: 1rem");
    expect(text).toContain("## Tokens in `.dark` (1)\n--background: #000000");
    expect(text).toContain("## Utilities (2)\nglass, squircle");
    expect(text).not.toContain("@import");
  });

  it("explains an unexpected shape", async () => {
    const { site } = mockSite({ "/r/style.json": { css: "nope" } });
    await expect(listStylesAndTokens(site)).rejects.toThrow("unexpected shape");
  });
});
