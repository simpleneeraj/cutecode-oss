import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";

import { Input, type InputProps, inputVariants } from "./input";

const inputBase =
  "w-full min-w-0 rounded-inherit bg-transparent outline-none autofill-steady placeholder:text-muted-foreground/72";

const expectedInputClassNames = {
  sm: `${inputBase} h-7.5 px-control-inset-small sm:h-6.5`,
  default:
    "h-control-medium w-full min-w-0 rounded-inherit bg-transparent px-control-inset-medium outline-none autofill-steady placeholder:text-muted-foreground/72",
  lg: "w-full min-w-0 rounded-inherit bg-transparent px-control-inset-medium outline-none autofill-steady placeholder:text-muted-foreground/72 h-9.5 sm:h-8.5",
};

const sizeCases: { size: InputProps["size"]; className: string }[] = [
  { size: "sm", className: expectedInputClassNames.sm },
  { size: undefined, className: expectedInputClassNames.default },
  { size: "default", className: expectedInputClassNames.default },
  { size: "lg", className: expectedInputClassNames.lg },
];

function readInputClassName(markup: string) {
  const inputTag = /<input[^>]*>/.exec(markup)?.[0] ?? "";
  return /class="([^"]*)"/.exec(inputTag)?.[1];
}

describe("Input", () => {
  it("keeps the input classes for every size", () => {
    for (const { size, className } of sizeCases) {
      const markup = renderToStaticMarkup(<Input size={size} />);
      expect(readInputClassName(markup)).toBe(className);
    }
  });

  it("keeps the native input classes for every size", () => {
    for (const { size, className } of sizeCases) {
      const markup = renderToStaticMarkup(<Input nativeInput size={size} />);
      expect(readInputClassName(markup)).toBe(className);
    }
  });

  it("renders a numeric size with the default classes", () => {
    const markup = renderToStaticMarkup(<Input size={20} />);
    expect(readInputClassName(markup)).toBe(expectedInputClassNames.default);
    expect(markup).toContain('size="20"');
  });

  it("adds the file classes after the size classes", () => {
    const markup = renderToStaticMarkup(<Input size="sm" type="file" />);
    expect(readInputClassName(markup)).toBe(
      `${expectedInputClassNames.sm} text-muted-foreground file:me-3 file:bg-transparent file:text-density-subheadline file:font-medium file:text-foreground`,
    );
  });

  it("uses the nested toolbar radius inside a toolbar", () => {
    const markup = renderToStaticMarkup(<Input />);
    expect(markup).toContain("in-data-[slot=toolbar]:rounded-density-surface-inner");
    expect(markup).not.toContain("in-data-[slot=toolbar]:rounded-control");
  });

  it("exports the size variants", () => {
    expect(inputVariants({ size: "lg" })).toContain("h-9.5 sm:h-8.5");
    expect(inputVariants()).toBe(inputVariants({ size: "default" }));
  });
});
