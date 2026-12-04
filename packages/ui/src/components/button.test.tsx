import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";

import { Button } from "./button";

function renderButton(loading: boolean) {
  return renderToStaticMarkup(
    <Button loading={loading} variant="filled">
      Save
    </Button>,
  );
}

describe("Button loading", () => {
  it("marks the button busy and disabled", () => {
    const markup = renderButton(true);

    expect(markup).toContain('aria-busy="true"');
    expect(markup).toContain('aria-disabled="true"');
    expect(markup).toContain('data-loading=""');
    expect(markup).toMatch(/<button[^>]*\sdisabled=""/);
  });

  it("keeps the label in place so the width stays the same", () => {
    const markup = renderButton(true);

    expect(markup).toContain("Save");
    expect(markup).toContain("data-loading:text-transparent");
    expect(markup).toMatch(/<span class="[^"]*\babsolute inset-0\b[^"]*" data-slot="button-loading-indicator">/);
  });

  it("renders no loading state by default", () => {
    const markup = renderButton(false);

    expect(markup).not.toContain("aria-busy=");
    expect(markup).not.toContain("aria-disabled=");
    expect(markup).not.toContain("data-loading=");
    expect(markup).not.toContain('data-slot="button-loading-indicator"');
    expect(markup).not.toMatch(/\sdisabled=""/);
  });

  it("keeps an explicit disabled when not loading", () => {
    const markup = renderToStaticMarkup(<Button disabled>Save</Button>);

    expect(markup).toMatch(/<button[^>]*\sdisabled=""/);
    expect(markup).not.toContain("aria-busy=");
  });

  it("drops the shadow when disabled", () => {
    const markup = renderToStaticMarkup(
      <Button disabled variant="outline">
        Save
      </Button>,
    );

    expect(markup).toContain("disabled:shadow-none");
    expect(markup).toContain("aria-disabled:shadow-none");
  });

  it("keeps a rendered link enabled natively while loading", () => {
    const markup = renderToStaticMarkup(
      <Button loading render={<a href="/docs" />}>
        Docs
      </Button>,
    );

    expect(markup).toMatch(/^<a[^>]*\saria-disabled="true"/);
    expect(markup).not.toMatch(/\sdisabled=""/);
    expect(markup).toContain("Docs");
    expect(markup).toContain('data-slot="button-loading-indicator"');
  });
});

describe("Button type", () => {
  it("defaults to a plain button so it never submits a form by accident", () => {
    expect(renderToStaticMarkup(<Button>Save</Button>)).toMatch(/<button[^>]*\stype="button"/);
  });

  it("leaves type to the rendered element", () => {
    expect(renderToStaticMarkup(<Button render={<a href="/docs" />}>Docs</Button>)).not.toContain('type="button"');
  });
});
