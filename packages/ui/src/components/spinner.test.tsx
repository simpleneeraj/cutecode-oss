import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";

import { Button } from "./button";
import { Loader } from "./loader";
import { Spinner } from "./spinner";

const motionSettings = vi.hoisted(() => ({ isReducedMotion: false }));

vi.mock("motion/react", async (importOriginal) => {
  const original = await importOriginal<typeof import("motion/react")>();
  return { ...original, useReducedMotion: () => motionSettings.isReducedMotion };
});

function renderSpinner(isReducedMotion: boolean) {
  motionSettings.isReducedMotion = isReducedMotion;
  return renderToStaticMarkup(<Spinner />);
}

describe("Spinner", () => {
  it("renders the Loader ring in the current text color", () => {
    const markup = renderSpinner(false);
    expect(markup).toContain('data-slot="spinner"');
    expect(markup).toContain('data-slot="loader-ring"');
    expect(markup).toContain("stroke-current");
    expect(markup).not.toContain("stroke-brand");
  });

  it("announces loading to screen readers", () => {
    const markup = renderSpinner(false);
    expect(markup).toContain('role="status"');
    expect(markup).toContain('aria-label="Loading"');
  });

  it("passes a size class and svg props to the ring", () => {
    motionSettings.isReducedMotion = false;
    const markup = renderToStaticMarkup(<Spinner aria-label="Saving" className="size-10" />);
    expect(markup).toContain('aria-label="Saving"');
    expect(markup).toContain('class="size-10"');
    expect(markup).toContain('width="24"');
  });

  it("stays still under Reduce Motion", () => {
    expect(renderSpinner(false)).not.toContain("data-still");
    expect(renderSpinner(true)).toContain("data-still");
  });

  it("shares the ring with Loader", () => {
    motionSettings.isReducedMotion = false;
    const markup = renderToStaticMarkup(<Loader />);
    expect(markup).toContain('data-slot="loader-ring"');
    expect(markup).toContain("stroke-brand");
  });

  it("puts the ring inside a loading Button", () => {
    motionSettings.isReducedMotion = false;
    const markup = renderToStaticMarkup(<Button loading>Save</Button>);
    expect(markup).toMatch(/data-slot="button-loading-indicator"><span[^>]*data-slot="spinner"/);
    expect(markup).toContain('data-slot="loader-ring"');
  });
});
