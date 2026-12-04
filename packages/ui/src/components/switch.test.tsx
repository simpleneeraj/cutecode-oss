import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";

import { Switch } from "./switch";

const pressedSelector = "in-[[role=switch]:active,[data-slot=label]:active,[data-slot=field-label]:active]";

function readClassNames(markup: string) {
  return [...markup.matchAll(/class="([^"]*)"/g)].map((match) => match[1].split(" "));
}

function renderSwitch(className?: string) {
  const [root, thumb] = readClassNames(renderToStaticMarkup(<Switch aria-label="Sync" className={className} />));
  return { root, thumb };
}

describe("Switch", () => {
  it("sizes the track and thumb from the default size", () => {
    const { root, thumb } = renderSwitch();
    expect(root).toContain("switch-track");
    expect(root).toContain("thumb-size-5");
    expect(root).toContain("sm:thumb-size-4");
    expect(thumb).toContain("switch-thumb");
  });

  it("sets the thumb size from the size prop", () => {
    const [small] = readClassNames(renderToStaticMarkup(<Switch aria-label="Sync" size="sm" />));
    const [large] = readClassNames(renderToStaticMarkup(<Switch aria-label="Sync" size="lg" />));
    expect(small).toContain("thumb-size-4");
    expect(small).toContain("sm:thumb-size-3.5");
    expect(large).toContain("thumb-size-6");
    expect(large).toContain("sm:thumb-size-5");
  });

  it("squashes the thumb while the switch or its label is pressed, unless disabled", () => {
    const { thumb } = renderSwitch();
    expect(thumb).toContain(`${pressedSelector}:not-data-disabled:scale-x-110`);
    expect(thumb).toContain(`${pressedSelector}:not-data-disabled:rounded-thumb`);
    expect(thumb).toContain("rounded-full");
  });

  it("flips the slide and squash origin for right-to-left text", () => {
    const { thumb } = renderSwitch();
    expect(thumb).toContain("rtl:origin-right");
    expect(thumb).toContain("rtl:data-checked:origin-left");
  });

  it("drops the transitions under Reduce Motion", () => {
    const { root, thumb } = renderSwitch();
    expect(root).toContain("motion-reduce:transition-none");
    expect(thumb).toContain("motion-reduce:transition-none");
  });
});
