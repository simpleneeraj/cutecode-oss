import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { renderThemeCss, renderTokensCss, toVariableName } from "./css";
import { densities, Density } from "./density";
import { tokensFile } from "./file";
import { FontPairing } from "./fonts";
import { Palette } from "./palettes";
import { Style, styles } from "./styles";

it("tokens.css matches the generator output", () => {
  expect(readFileSync(tokensFile, "utf8")).toBe(renderTokensCss());
});

it("renders one combination as root and dark variables", () => {
  const css = renderThemeCss({ style: Style.Pop, palette: Palette.Teal, font: FontPairing.Pop });
  expect(css.startsWith(":root {")).toBe(true);
  expect(css).toContain("\n.dark {");
  expect(css).toContain("  --radius-control: 12px;");
  expect(css).toContain("  --edge-width: 2px;");
  expect(css).toContain('  --font-heading: "Archivo Black"');
  expect(css).not.toContain("[data-");
});

describe.each(Object.values(Style))("%s radii and focus rings", (style) => {
  const tokens = styles[style];
  const framePadding = 6;

  it("leaves room for the frame padding between overlay and surface", () => {
    expect(Number.parseFloat(tokens.radiusOverlay) - Number.parseFloat(tokens.radiusSurface)).toBeGreaterThanOrEqual(
      framePadding,
    );
  });

  it("emits the invalid and offset focus rings", () => {
    const css = renderThemeCss({ style, palette: Palette.Neutral, font: FontPairing.System });
    expect(css).toContain("  --focus-ring-invalid: ");
    expect(css).toContain("  --focus-ring-offset: ");
  });
});

it("defines the density-aware nested radii in the theme", () => {
  const themeCss = readFileSync(new URL("../styles/theme.css", import.meta.url), "utf8");
  ["density-control-inner", "density-surface-inner", "density-overlay-inner"].forEach((name) =>
    expect(themeCss).toContain(`  --radius-${name}: max(0px, `),
  );
  expect(themeCss).toContain("  --radius-item: max(4px, ");
  expect(themeCss).not.toMatch(/--radius-(control|surface|overlay)-inner/);
});

it("renders the default combination as the head of tokens.css", () => {
  const css = renderThemeCss({ style: Style.Tactile, palette: Palette.Neutral, font: FontPairing.System });
  expect(renderTokensCss()).toContain(css.trimEnd());
});

describe("density", () => {
  const css = renderTokensCss();
  const regularRoot = ":root {\n  --control-height-small: 2rem;";
  const compactFromSmallBreakpoint =
    "@media (min-width: 40rem) {\n  :root {\n    --control-height-small: 1.75rem;";
  const regularOverride = '[data-density="regular"] {\n  --control-height-small: 2rem;';
  const compactOverride = '[data-density="compact"] {\n  --control-height-small: 1.75rem;';

  it("matches the coss sizes in regular", () => {
    const regular = densities[Density.Regular];
    expect([regular.controlHeightMedium, regular.fieldHeight, regular.rowHeight]).toEqual([
      "2.25rem",
      "2.125rem",
      "2rem",
    ]);
    expect(regular.bodySize).toBe("1rem");
  });

  it("renders regular on the root, compact from the small breakpoint, then the data-density overrides", () => {
    const positions = [regularRoot, compactFromSmallBreakpoint, regularOverride, compactOverride].map((block) =>
      css.indexOf(block),
    );
    expect(positions.every((position) => position > 0)).toBe(true);
    expect(positions).toEqual(positions.toSorted((first, second) => first - second));
  });

  it("renders every density token in every block", () => {
    const variableNames = Object.keys(densities[Density.Regular]).map(toVariableName);
    const blocks = [regularRoot, compactFromSmallBreakpoint, regularOverride, compactOverride].map(
      (block) => css.slice(css.indexOf(block)).split("}")[0],
    );
    blocks.forEach((block) => variableNames.forEach((name) => expect(block).toContain(`${name}: `)));
  });

  it("leaves density out of a single theme export", () => {
    const themeCss = renderThemeCss({ style: Style.Tactile, palette: Palette.Blue, font: FontPairing.System });
    expect(themeCss).not.toContain("--row-height");
  });
});
