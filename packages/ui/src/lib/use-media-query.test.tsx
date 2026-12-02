import { renderToStaticMarkup } from "react-dom/server";
import { expect, it } from "vitest";

import { useMediaQuery } from "./use-media-query";

function MatchProbe() {
  const matches = useMediaQuery("(width < 48rem)");
  return <span>{matches ? "match" : "no match"}</span>;
}

it("reports no match on the server, before any window exists", () => {
  expect(renderToStaticMarkup(<MatchProbe />)).toBe("<span>no match</span>");
});
