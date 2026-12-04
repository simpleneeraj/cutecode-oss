"use client";

import { ScrollArea as ScrollAreaPrimitive } from "@base-ui/react/scroll-area";

import { cn } from "../lib/cn";

const scrollAreaClassNames = {
  thumb: "relative flex-1 rounded-full bg-foreground/20",
};

type ScrollAreaProps = ScrollAreaPrimitive.Root.Props & {
  scrollFade?: boolean;
  scrollbarGutter?: boolean;
  overscrollContain?: boolean;
  fill?: boolean;
  clampContentMinWidth?: boolean;
};

function ScrollArea({ className, children, fill = false, clampContentMinWidth = true, ...props }: ScrollAreaProps) {
  const { scrollFade = false, scrollbarGutter = false, overscrollContain = true, ...rootProps } = props;
  return (
    <ScrollAreaPrimitive.Root className={cn("size-full min-h-0", className)} {...rootProps}>
      <ScrollAreaPrimitive.Viewport
        className={cn(
          "h-full rounded-inherit transition-shadow outline-none focus-visible:shadow-focus",
          scrollFade &&
            "mask-t-from-(--fade-top) mask-r-from-(--fade-right) mask-b-from-(--fade-bottom) mask-l-from-(--fade-left) scroll-fade",
          scrollbarGutter && "data-has-overflow-x:pb-2.5 data-has-overflow-y:pe-2.5",
          overscrollContain && "data-has-overflow-x:overscroll-x-contain data-has-overflow-y:overscroll-y-contain",
        )}
        data-slot="scroll-area-viewport"
      >
        <ScrollAreaPrimitive.Content
          className={cn(fill && "size-full")}
          data-slot="scroll-area-content"
          style={clampContentMinWidth ? { minWidth: 0 } : undefined}
        >
          {children}
        </ScrollAreaPrimitive.Content>
      </ScrollAreaPrimitive.Viewport>
      <ScrollBar orientation="vertical" />
      <ScrollBar orientation="horizontal" />
      <ScrollAreaPrimitive.Corner data-slot="scroll-area-corner" />
    </ScrollAreaPrimitive.Root>
  );
}

function ScrollBar({ className, orientation = "vertical", ...props }: ScrollAreaPrimitive.Scrollbar.Props) {
  return (
    <ScrollAreaPrimitive.Scrollbar
      className={cn(
        "m-1 flex opacity-0 transition-opacity delay-300 data-hovering:opacity-100 data-hovering:delay-0 data-hovering:duration-100 data-scrolling:opacity-100 data-scrolling:delay-0 data-scrolling:duration-100 data-[orientation=horizontal]:h-1.5 data-[orientation=horizontal]:flex-col data-[orientation=vertical]:w-1.5",
        className,
      )}
      data-slot="scroll-area-scrollbar"
      orientation={orientation}
      {...props}
    >
      <ScrollAreaPrimitive.Thumb
        className={scrollAreaClassNames.thumb}
        data-slot="scroll-area-thumb"
      />
    </ScrollAreaPrimitive.Scrollbar>
  );
}

export { ScrollArea, ScrollBar, ScrollAreaPrimitive };
