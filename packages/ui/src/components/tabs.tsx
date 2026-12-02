"use client";

import { Tabs as TabsPrimitive } from "@base-ui/react/tabs";
import * as React from "react";

import { cn } from "../lib/cn";
import { SegmentSize, segmentSizeClassNames, type SegmentSizeValue } from "./segment-sizes";

type TabsVariant = "default" | "underline";

const tabSizeClassNames = {
  default: segmentSizeClassNames,
  underline: {
    [SegmentSize.Small]: "h-control-small px-2",
    [SegmentSize.Default]: "h-control-medium px-2.5",
    [SegmentSize.Large]: "h-control-large px-3",
  },
};

const TabsSizeContext = React.createContext(tabSizeClassNames.default[SegmentSize.Default]);

function Tabs({ className, ...props }: TabsPrimitive.Root.Props) {
  return (
    <TabsPrimitive.Root
      className={cn("flex flex-col gap-2 data-[orientation=vertical]:flex-row", className)}
      data-slot="tabs"
      {...props}
    />
  );
}

function TabsList({
  variant = "default",
  size = SegmentSize.Default,
  className,
  children,
  ...props
}: TabsPrimitive.List.Props & {
  variant?: TabsVariant;
  size?: SegmentSizeValue;
}) {
  return (
    <TabsPrimitive.List
      className={cn(
        "relative z-0 flex w-fit items-center justify-center gap-0.5 text-foreground data-[orientation=vertical]:flex-col",
        variant === "default"
          ? "rounded-density-control edge bg-secondary p-0.5"
          : "data-[orientation=vertical]:px-1 data-[orientation=horizontal]:py-1 *:data-[slot=tabs-tab]:hover:bg-foreground/7",
        className,
      )}
      data-size={size}
      data-slot="tabs-list"
      {...props}
    >
      <TabsSizeContext.Provider value={tabSizeClassNames[variant][size]}>{children}</TabsSizeContext.Provider>
      <TabsPrimitive.Indicator
        className={cn(
          "absolute left-0 h-(--active-tab-height) w-(--active-tab-width) translate-x-(--active-tab-left) transition-indicator duration-snappy ease-snappy motion-reduce:transition-none",
          variant === "underline"
            ? "data-[orientation=vertical]:-translate-x-px -translate-y-(--active-tab-bottom) bottom-0 z-10 bg-brand data-[orientation=horizontal]:h-0.5 data-[orientation=vertical]:w-0.5 data-[orientation=horizontal]:translate-y-px"
            : "-z-1 top-0 translate-y-(--active-tab-top) rounded-density-control-inner bg-segment-thumb shadow-thumb",
        )}
        data-slot="tab-indicator"
      />
    </TabsPrimitive.List>
  );
}

function TabsTab({ className, ...props }: TabsPrimitive.Tab.Props) {
  const sizeClassName = React.useContext(TabsSizeContext);

  return (
    <TabsPrimitive.Tab
      className={cn(
        "hit-area relative flex shrink-0 grow items-center justify-center gap-1.5 whitespace-nowrap rounded-density-control-inner font-medium text-density-body text-muted-foreground outline-none transition-colors hover:text-foreground focus-visible:shadow-focus data-disabled:pointer-events-none data-[orientation=vertical]:w-full data-[orientation=vertical]:justify-start data-active:text-foreground data-disabled:opacity-64 [&_svg:not([class*='opacity-'])]:opacity-80 [&_svg:not([class*='size-'])]:size-4.5 sm:[&_svg:not([class*='size-'])]:size-4 [&_svg]:pointer-events-none [&_svg]:-mx-0.5 [&_svg]:shrink-0",
        sizeClassName,
        className,
      )}
      data-slot="tabs-tab"
      {...props}
    />
  );
}

function TabsPanel({ className, ...props }: TabsPrimitive.Panel.Props) {
  return <TabsPrimitive.Panel className={cn("flex-1 outline-none", className)} data-slot="tabs-content" {...props} />;
}

export { Tabs, TabsList, TabsTab, TabsTab as TabsTrigger, TabsPanel, TabsPanel as TabsContent, TabsPrimitive };
