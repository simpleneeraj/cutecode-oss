import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";

import { Loader, LoaderVariant, loaderLoops, readLoopMotion } from "./loader";

const motionSettings = vi.hoisted(() => ({ isReducedMotion: false }));

vi.mock("motion/react", async (importOriginal) => {
  const original = await importOriginal<typeof import("motion/react")>();
  return { ...original, useReducedMotion: () => motionSettings.isReducedMotion };
});

function renderTyping(isReducedMotion: boolean) {
  motionSettings.isReducedMotion = isReducedMotion;
  return renderToStaticMarkup(<Loader label="Maya is typing…" variant={LoaderVariant.Typing} />);
}

describe("Loader", () => {
  it("announces its label as a status", () => {
    const markup = renderTyping(false);
    expect(markup).toContain('role="status"');
    expect(markup).toContain("Maya is typing…");
    expect(markup).toContain('data-variant="typing"');
  });

  it("drops the loop under Reduce Motion", () => {
    expect(readLoopMotion(loaderLoops.typing, true)).toEqual({});
    expect(readLoopMotion(loaderLoops.typing, false, 0.2)).toMatchObject({ transition: { delay: 0.2 } });
  });

  it("keeps the typing dots still under Reduce Motion", () => {
    expect(renderTyping(false)).not.toContain("data-still");
    expect(renderTyping(true)).toContain("data-still");
  });

  it("renders every variant", () => {
    motionSettings.isReducedMotion = false;
    const variants = Object.values(LoaderVariant).filter((variant) =>
      renderToStaticMarkup(<Loader variant={variant} />).includes(`data-variant="${variant}"`),
    );
    expect(variants).toEqual(Object.values(LoaderVariant));
  });
});
