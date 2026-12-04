import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";

import { Card, CardFrame, CardFrameFooter, CardFrameHeader } from "./card";
import { Frame, FrameDescription, FrameFooter, FrameHeader, FramePanel, FrameTitle } from "./frame";
import { frameClassNames } from "./frame-classes";
import { classesOf, slotsIn } from "./markup.test.helpers";

function expectClasses(markup: string, slot: string, classNames: string) {
  expect([...classesOf(markup, slot)]).toEqual(expect.arrayContaining(classNames.split(" ")));
}

describe("Frame", () => {
  it("renders its data-slot parts", () => {
    const markup = renderToStaticMarkup(
      <Frame>
        <FrameHeader>
          <FrameTitle>Title</FrameTitle>
          <FrameDescription>Body</FrameDescription>
        </FrameHeader>
        <FramePanel>Panel</FramePanel>
        <FrameFooter>Footer</FrameFooter>
      </Frame>,
    );
    expect(slotsIn(markup)).toEqual(
      expect.arrayContaining([
        "frame",
        "frame-header",
        "frame-title",
        "frame-description",
        "frame-panel",
        "frame-footer",
      ]),
    );
  });

  it("shares its tray, panel, header and footer classes with CardFrame and Card", () => {
    const frame = renderToStaticMarkup(
      <Frame>
        <FrameHeader>Header</FrameHeader>
        <FramePanel>Panel</FramePanel>
        <FrameFooter>Footer</FrameFooter>
      </Frame>,
    );
    const cardFrame = renderToStaticMarkup(
      <CardFrame>
        <CardFrameHeader>Header</CardFrameHeader>
        <Card>Card</Card>
        <CardFrameFooter>Footer</CardFrameFooter>
      </CardFrame>,
    );

    expectClasses(frame, "frame", frameClassNames.tray);
    expectClasses(cardFrame, "card-frame", frameClassNames.tray);
    expectClasses(frame, "frame-panel", frameClassNames.panel);
    expectClasses(cardFrame, "card", frameClassNames.panel);
    expectClasses(frame, "frame-header", frameClassNames.header);
    expectClasses(cardFrame, "card-frame-header", frameClassNames.header);
    expectClasses(frame, "frame-footer", frameClassNames.footer);
    expectClasses(cardFrame, "card-frame-footer", frameClassNames.footer);
  });
});
