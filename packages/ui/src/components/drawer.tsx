"use client";

import * as React from "react";
import { mergeProps } from "@base-ui/react/merge-props";
import { useRender } from "@base-ui/react/use-render";
import { useDirection } from "@base-ui/react/direction-provider";
import { Drawer as DrawerPrimitive } from "@base-ui/react/drawer";
import { CloseIcon } from "@solar-icons/react/linear/close";

import { cn } from "../lib/cn";
import { Button } from "./button";
import { ScrollArea } from "./scroll-area";

enum DrawerPosition {
  Bottom = "bottom",
  Left = "left",
}

type DrawerSwipeDirection = NonNullable<DrawerPrimitive.Root.Props["swipeDirection"]>;

type DrawerPositionDetails = {
  swipeDirection: DrawerSwipeDirection;
  rtlSwipeDirection: DrawerSwipeDirection;
  viewport: string;
  popup: string;
};

const drawerBaseClassNames = {
  viewport: "fixed inset-0 z-50 touch-none",
  popup:
    "relative flex max-h-full min-h-0 min-w-0 touch-none flex-col edge bg-popover pb-safe-inset text-popover-foreground shadow-raised transition-transform duration-drawer ease-drawer will-change-transform outline-none squircle data-ending-style:duration-drawer-swipe data-swiping:select-none motion-reduce:transition-none",
};

const drawerPositions: Record<DrawerPosition, DrawerPositionDetails> = {
  [DrawerPosition.Bottom]: {
    swipeDirection: "down",
    rtlSwipeDirection: "down",
    viewport: `${drawerBaseClassNames.viewport} grid grid-rows-end pt-safe`,
    popup: `${drawerBaseClassNames.popup} row-start-2 w-full translate-y-(--drawer-swipe-movement-y) rounded-t-density-overlay pt-2 data-ending-style:translate-y-full data-starting-style:translate-y-full`,
  },
  [DrawerPosition.Left]: {
    swipeDirection: "left",
    rtlSwipeDirection: "right",
    viewport: `${drawerBaseClassNames.viewport} flex justify-start`,
    popup: `${drawerBaseClassNames.popup} h-full w-11/12 max-w-xs translate-x-(--drawer-swipe-movement-x) rounded-e-density-overlay pt-safe-compact ltr:data-ending-style:-translate-x-full ltr:data-starting-style:-translate-x-full rtl:data-ending-style:translate-x-full rtl:data-starting-style:translate-x-full`,
  },
};

const DrawerPositionContext = React.createContext(DrawerPosition.Bottom);

function Drawer({
  position = DrawerPosition.Bottom,
  ...props
}: DrawerPrimitive.Root.Props & { position?: DrawerPosition }) {
  const details = drawerPositions[position];
  const swipeDirection = useDirection() === "rtl" ? details.rtlSwipeDirection : details.swipeDirection;

  return (
    <DrawerPositionContext value={position}>
      <DrawerPrimitive.Root swipeDirection={swipeDirection} {...props} />
    </DrawerPositionContext>
  );
}

function DrawerBackdrop({ className, ...props }: DrawerPrimitive.Backdrop.Props) {
  return (
    <DrawerPrimitive.Backdrop
      className={cn(
        "fixed inset-0 z-50 bg-scrim opacity-drawer-swipe transition-opacity duration-drawer ease-drawer data-ending-style:opacity-0 data-ending-style:duration-drawer-swipe data-starting-style:opacity-0 data-swiping:duration-0 motion-reduce:transition-none",
        className,
      )}
      data-slot="drawer-backdrop"
      {...props}
    />
  );
}

function DrawerCloseButton() {
  return (
    <DrawerPrimitive.Close
      aria-label="Close"
      className="absolute end-2 top-2 z-1"
      render={<Button size="icon" variant="ghost" />}
    >
      <CloseIcon aria-hidden="true" />
    </DrawerPrimitive.Close>
  );
}

function DrawerGrabber() {
  return (
    <span
      aria-hidden="true"
      className="absolute inset-x-0 top-3 mx-auto h-1 w-12 rounded-full bg-input/60"
      data-slot="drawer-grabber"
    />
  );
}

function DrawerPositionedPopup({ className, children, ...props }: DrawerPrimitive.Popup.Props) {
  const position = React.useContext(DrawerPositionContext);
  const classNames = drawerPositions[position];
  const hasGrabber = position === DrawerPosition.Bottom;

  return (
    <DrawerPrimitive.Viewport className={classNames.viewport} data-slot="drawer-viewport">
      <DrawerPrimitive.Popup className={cn(classNames.popup, className)} data-slot="drawer-popup" {...props}>
        {hasGrabber && <DrawerGrabber />}
        {children}
        <DrawerCloseButton />
      </DrawerPrimitive.Popup>
    </DrawerPrimitive.Viewport>
  );
}

function DrawerPopup({
  portalProps,
  ...props
}: DrawerPrimitive.Popup.Props & {
  portalProps?: DrawerPrimitive.Portal.Props;
}) {
  return (
    <DrawerPrimitive.VirtualKeyboardProvider>
      <DrawerPrimitive.Portal {...portalProps}>
        <DrawerBackdrop />
        <DrawerPositionedPopup {...props} />
      </DrawerPrimitive.Portal>
    </DrawerPrimitive.VirtualKeyboardProvider>
  );
}

function DrawerHeader({ className, render, ...props }: useRender.ComponentProps<"div">) {
  const defaultProps = {
    className: cn(
      "flex flex-col gap-2 p-6 pe-12 in-[[data-slot=drawer-popup]:has([data-slot=drawer-panel])]:pb-3 max-sm:pb-4",
      className,
    ),
    "data-slot": "drawer-header",
  };

  return useRender({
    defaultTagName: "div",
    props: mergeProps<"div">(defaultProps, props),
    render,
  });
}

function DrawerTitle({ className, ...props }: DrawerPrimitive.Title.Props) {
  return (
    <DrawerPrimitive.Title
      className={cn("font-heading text-title3 leading-none font-bold", className)}
      data-slot="drawer-title"
      {...props}
    />
  );
}

function DrawerDescription({ className, ...props }: DrawerPrimitive.Description.Props) {
  return (
    <DrawerPrimitive.Description
      className={cn("text-density-subheadline text-muted-foreground", className)}
      data-slot="drawer-description"
      {...props}
    />
  );
}

function DrawerPanel({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <ScrollArea className="touch-auto" scrollFade>
      <DrawerPrimitive.Content
        className={cn(
          "p-6 in-[[data-slot=drawer-popup]:has([data-slot=drawer-footer])]:pb-1 in-[[data-slot=drawer-popup]:has([data-slot=drawer-header])]:pt-1",
          className,
        )}
        data-slot="drawer-panel"
        {...props}
      />
    </ScrollArea>
  );
}

function DrawerFooter({ className, render, ...props }: useRender.ComponentProps<"div">) {
  const defaultProps = {
    className: cn(
      "flex flex-col-reverse gap-2 px-6 pt-4 pb-6 in-[[data-slot=drawer-popup]:has([data-slot=drawer-panel])]:pt-3 sm:flex-row sm:justify-end",
      className,
    ),
    "data-slot": "drawer-footer",
  };

  return useRender({
    defaultTagName: "div",
    props: mergeProps<"div">(defaultProps, props),
    render,
  });
}

export {
  Drawer,
  DrawerPosition,
  drawerPositions,
  DrawerPopup,
  DrawerHeader,
  DrawerTitle,
  DrawerDescription,
  DrawerPanel,
  DrawerFooter,
  DrawerPrimitive,
};
