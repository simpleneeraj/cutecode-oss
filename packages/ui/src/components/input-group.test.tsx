import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";

import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
  InputGroupText,
  InputGroupTextarea,
} from "./input-group";
import { slotsIn } from "./markup.test.helpers";

describe("InputGroup", () => {
  it("renders its data-slot parts around an input", () => {
    const markup = renderToStaticMarkup(
      <InputGroup>
        <InputGroupAddon>
          <InputGroupText>https://</InputGroupText>
        </InputGroupAddon>
        <InputGroupInput aria-label="Website" />
        <InputGroupAddon align="inline-end">
          <InputGroupButton aria-label="Copy">C</InputGroupButton>
        </InputGroupAddon>
      </InputGroup>,
    );
    expect(slotsIn(markup)).toEqual(
      expect.arrayContaining([
        "input-group",
        "input-group-addon",
        "input-group-text",
        "input-control",
        "input",
        "input-group-button",
      ]),
    );
  });

  it("renders its data-slot parts around a textarea", () => {
    const markup = renderToStaticMarkup(
      <InputGroup>
        <InputGroupTextarea aria-label="Message" />
        <InputGroupAddon align="block-end">
          <InputGroupText>0 of 280</InputGroupText>
        </InputGroupAddon>
      </InputGroup>,
    );
    expect(slotsIn(markup)).toEqual(
      expect.arrayContaining(["input-group", "textarea-control", "textarea", "input-group-addon", "input-group-text"]),
    );
  });

  it("names the group and hands the input its own slot", () => {
    const markup = renderToStaticMarkup(
      <InputGroup>
        <InputGroupInput aria-label="Search" />
      </InputGroup>,
    );
    expect(markup).toContain('role="group"');
    expect(markup).toMatch(/class="contents"[^>]*data-slot="input-control"/);
  });
});
