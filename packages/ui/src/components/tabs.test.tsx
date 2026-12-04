import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";

import { SegmentSize } from "./segment-sizes";
import { Tabs, TabsList, TabsTab, tabsListVariants } from "./tabs";

const listBase =
  "relative z-0 flex w-fit items-center justify-center gap-0.5 text-foreground data-[orientation=vertical]:flex-col";

const indicatorBase =
  "absolute left-0 h-(--active-tab-height) w-(--active-tab-width) translate-x-(--active-tab-left) transition-indicator duration-snappy ease-snappy motion-reduce:transition-none";

const expectedClassNames = {
  default: {
    list: `${listBase} rounded-density-control edge bg-secondary p-0.5`,
    indicator: `${indicatorBase} top-0 -z-1 translate-y-(--active-tab-top) rounded-density-control-inner bg-segment-thumb shadow-thumb`,
  },
  underline: {
    list: `${listBase} data-[orientation=horizontal]:py-1 data-[orientation=vertical]:px-1 *:data-[slot=tabs-tab]:hover:bg-foreground/7`,
    indicator: `${indicatorBase} bottom-0 z-10 -translate-y-(--active-tab-bottom) bg-brand data-[orientation=horizontal]:h-0.5 data-[orientation=horizontal]:translate-y-px data-[orientation=vertical]:w-0.5 data-[orientation=vertical]:-translate-x-px`,
  },
};

function readSlotClassName(markup: string, slot: string) {
  return new RegExp(`data-slot="${slot}"[^>]*class="([^"]*)"`).exec(markup)?.[1];
}

function renderTabs(variant: keyof typeof expectedClassNames) {
  return renderToStaticMarkup(
    <Tabs defaultValue="code">
      <TabsList size={SegmentSize.Default} variant={variant}>
        <TabsTab value="code">Code</TabsTab>
      </TabsList>
    </Tabs>,
  );
}

describe("Tabs", () => {
  it("keeps the list and indicator classes for every variant", () => {
    for (const [variant, classNames] of Object.entries(expectedClassNames)) {
      const markup = renderTabs(variant === "underline" ? "underline" : "default");
      expect(readSlotClassName(markup, "tabs-list")).toBe(classNames.list);
      expect(readSlotClassName(markup, "tab-indicator")).toBe(classNames.indicator);
    }
  });

  it("lets a tab className override the size", () => {
    const markup = renderToStaticMarkup(
      <Tabs defaultValue="code">
        <TabsList size={SegmentSize.Large}>
          <TabsTab className="h-12 px-6" value="code">
            Code
          </TabsTab>
        </TabsList>
      </Tabs>,
    );
    const tabClassName = readSlotClassName(markup, "tabs-tab") ?? "";
    expect(tabClassName).toContain("h-12 px-6");
    expect(tabClassName).toContain("min-w-segment-large");
    expect(tabClassName).not.toContain("h-segment-large");
  });

  it("exports the list variants", () => {
    expect(tabsListVariants()).toBe(expectedClassNames.default.list);
    expect(tabsListVariants({ variant: "underline" })).toBe(expectedClassNames.underline.list);
  });
});
