import type { ComponentProps } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";

import { Alert } from "./alert";

const variantTints: { tint: string; variant: ComponentProps<typeof Alert>["variant"] }[] = [
  { tint: "inset-ring-destructive/32", variant: "error" },
  { tint: "inset-ring-info/32", variant: "info" },
  { tint: "inset-ring-success/32", variant: "success" },
  { tint: "inset-ring-warning/32", variant: "warning" },
];

describe("Alert", () => {
  it("keeps the alert role", () => {
    expect(renderToStaticMarkup(<Alert>Saved</Alert>)).toContain('role="alert"');
  });

  it("tints the border of each status variant", () => {
    for (const { tint, variant } of variantTints) {
      const markup = renderToStaticMarkup(<Alert variant={variant}>Saved</Alert>);
      expect(markup).toContain(`inset-ring ${tint}`);
    }
  });

  it("leaves the default variant untinted", () => {
    expect(renderToStaticMarkup(<Alert>Saved</Alert>)).not.toContain("inset-ring");
  });
});
