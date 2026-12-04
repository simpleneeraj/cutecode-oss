"use client";

import * as React from "react";
import { mergeProps } from "@base-ui/react/merge-props";
import { useRender } from "@base-ui/react/use-render";
import { useDirection } from "@base-ui/react/direction-provider";
import { Drawer as DrawerPrimitive } from "@base-ui/react/drawer";
import { CloseIcon } from "@solar-icons/react/linear/close";

import { cn } from "../lib/cn";
import { Button } from "./button";
import {
  DrawerPosition,
  DrawerVariant,
  drawerClassNames,
  drawerPositions,
  readDrawerPopupClassName,
  readDrawerViewportClassName,
} from "./drawer-classes";
import {
  DrawerMenu,
  DrawerMenuCheckboxItem,
  DrawerMenuGroup,
  DrawerMenuGroupLabel,
  DrawerMenuItem,
  DrawerMenuRadioGroup,
  DrawerMenuRadioItem,
  DrawerMenuSeparator,
  DrawerMenuTrigger,
} from "./drawer-menu";
import { ScrollArea } from "./scroll-area";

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
      className={cn(drawerClassNames.backdrop, className)}
      data-slot="drawer-backdrop"
      {...props}
    />
  );
}

function DrawerCloseButton() {
  return (
    <DrawerPrimitive.Close
      aria-label="Close"
      className={drawerClassNames.closeButton}
      render={<Button size="icon" variant="ghost" />}
    >
      <CloseIcon aria-hidden="true" />
    </DrawerPrimitive.Close>
  );
}

function DrawerBar({
  className,
  position: positionProp,
  render,
  ...props
}: useRender.ComponentProps<"div"> & { position?: DrawerPosition }) {
  const contextPosition = React.useContext(DrawerPositionContext);
  const position = positionProp ?? contextPosition;
  const defaultProps = {
    "aria-hidden": true,
    className: cn(drawerClassNames.bar, drawerPositions[position].bar, className),
    "data-slot": "drawer-bar",
  };

  return useRender({
    defaultTagName: "div",
    props: mergeProps<"div">(defaultProps, props),
    render,
  });
}

function DrawerSwipeArea({
  className,
  position: positionProp,
  ...props
}: DrawerPrimitive.SwipeArea.Props & { position?: DrawerPosition }) {
  const contextPosition = React.useContext(DrawerPositionContext);
  const position = positionProp ?? contextPosition;

  return (
    <DrawerPrimitive.SwipeArea
      className={cn(drawerClassNames.swipeArea, drawerPositions[position].swipeArea, className)}
      data-slot="drawer-swipe-area"
      {...props}
    />
  );
}

function DrawerPositionedPopup({
  className,
  children,
  variant,
  ...props
}: DrawerPrimitive.Popup.Props & { variant: DrawerVariant }) {
  const position = React.useContext(DrawerPositionContext);

  return (
    <DrawerPrimitive.Viewport className={readDrawerViewportClassName(position, variant)} data-slot="drawer-viewport">
      <DrawerPrimitive.Popup
        className={cn(readDrawerPopupClassName(position, variant), className)}
        data-slot="drawer-popup"
        {...props}
      >
        {drawerPositions[position].hasBar && <DrawerBar position={position} />}
        {children}
        <DrawerCloseButton />
      </DrawerPrimitive.Popup>
    </DrawerPrimitive.Viewport>
  );
}

function DrawerPopup({
  portalProps,
  variant = DrawerVariant.Default,
  ...props
}: DrawerPrimitive.Popup.Props & { portalProps?: DrawerPrimitive.Portal.Props; variant?: DrawerVariant }) {
  return (
    <DrawerPrimitive.VirtualKeyboardProvider>
      <DrawerPrimitive.Portal {...portalProps}>
        <DrawerBackdrop />
        <DrawerPositionedPopup variant={variant} {...props} />
      </DrawerPrimitive.Portal>
    </DrawerPrimitive.VirtualKeyboardProvider>
  );
}

function DrawerHeader({ className, render, ...props }: useRender.ComponentProps<"div">) {
  const defaultProps = { className: cn(drawerClassNames.header, className), "data-slot": "drawer-header" };

  return useRender({
    defaultTagName: "div",
    props: mergeProps<"div">(defaultProps, props),
    render,
  });
}

function DrawerTitle({ className, ...props }: DrawerPrimitive.Title.Props) {
  return (
    <DrawerPrimitive.Title className={cn(drawerClassNames.title, className)} data-slot="drawer-title" {...props} />
  );
}

function DrawerDescription({ className, ...props }: DrawerPrimitive.Description.Props) {
  return (
    <DrawerPrimitive.Description
      className={cn(drawerClassNames.description, className)}
      data-slot="drawer-description"
      {...props}
    />
  );
}

function DrawerPanel({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <ScrollArea className={drawerClassNames.panelScroll} scrollFade>
      <DrawerPrimitive.Content className={cn(drawerClassNames.panel, className)} data-slot="drawer-panel" {...props} />
    </ScrollArea>
  );
}

function DrawerFooter({ className, render, ...props }: useRender.ComponentProps<"div">) {
  const defaultProps = { className: cn(drawerClassNames.footer, className), "data-slot": "drawer-footer" };

  return useRender({
    defaultTagName: "div",
    props: mergeProps<"div">(defaultProps, props),
    render,
  });
}

export {
  Drawer,
  DrawerPosition,
  DrawerVariant,
  drawerPositions,
  readDrawerPopupClassName,
  DrawerPopup,
  DrawerBar,
  DrawerSwipeArea,
  DrawerHeader,
  DrawerTitle,
  DrawerDescription,
  DrawerPanel,
  DrawerFooter,
  DrawerMenu,
  DrawerMenuItem,
  DrawerMenuSeparator,
  DrawerMenuGroup,
  DrawerMenuGroupLabel,
  DrawerMenuTrigger,
  DrawerMenuCheckboxItem,
  DrawerMenuRadioGroup,
  DrawerMenuRadioItem,
  DrawerPrimitive,
};
