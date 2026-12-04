import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";

import { classesOf, slotsIn } from "./markup.test.helpers";
import { Meter } from "./meter";
import { Progress, ProgressIndicator, ProgressLabel, ProgressTrack, ProgressValue } from "./progress";

describe("Progress", () => {
  it("renders its data-slot parts", () => {
    const markup = renderToStaticMarkup(
      <Progress value={40}>
        <ProgressLabel>Upload</ProgressLabel>
        <ProgressValue />
        <ProgressTrack>
          <ProgressIndicator />
        </ProgressTrack>
      </Progress>,
    );
    expect(slotsIn(markup)).toEqual(
      expect.arrayContaining(["progress", "progress-label", "progress-value", "progress-track", "progress-indicator"]),
    );
  });

  it("renders the indeterminate state when value is null", () => {
    expect(renderToStaticMarkup(<Progress value={null} />)).toContain("w-1/3");
  });

  it("shares its track and indicator classes with Meter", () => {
    const progress = renderToStaticMarkup(<Progress value={40} />);
    const meter = renderToStaticMarkup(<Meter value={40} />);
    expect(classesOf(progress, "progress-track")).toEqual(classesOf(meter, "meter-track"));
    expect(classesOf(progress, "progress-indicator")).toEqual(classesOf(meter, "meter-indicator"));
  });
});
