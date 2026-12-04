"use client";

import { mergeProps } from "@base-ui/react/merge-props";
import { useRender } from "@base-ui/react/use-render";
import type * as React from "react";

import { cn } from "../lib/cn";
import { useSidebar } from "../lib/sidebar-context";
import { Skeleton } from "./skeleton";
import { stateClassNames } from "./state-classes";
import { Tooltip, TooltipPopup, TooltipTrigger } from "./tooltip";

const sidebarIconCollapsed = "in-data-[collapsible=icon]:hidden";

const sidebarMenuClassNames = {
  action:
    "hit-area absolute flex size-6 items-center justify-center rounded-chip text-muted-foreground outline-none hover:bg-foreground/7 hover:text-foreground focus-visible:shadow-focus [&>svg]:pointer-events-none [&>svg]:shrink-0 [&>svg:not([class*='size-'])]:size-4",
  button: cn(
    "hit-area relative flex h-control-medium w-full min-w-0 items-center gap-2 overflow-hidden rounded-density-control px-2 text-start text-density-body text-foreground outline-none hover:bg-foreground/7 focus-visible:shadow-focus in-data-[collapsible=icon]:size-control-medium in-data-[collapsible=icon]:justify-center in-data-[collapsible=icon]:px-0 in-[[data-slot=sidebar-menu-item]:has([data-slot=sidebar-menu-action],[data-slot=sidebar-menu-badge])]:pe-8 data-active:bg-foreground/7 data-active:font-medium in-data-[collapsible=icon]:[&>span]:hidden [&>span:last-child]:truncate [&>svg]:pointer-events-none [&>svg]:shrink-0 [&>svg:not([class*='opacity-'])]:opacity-80 [&>svg:not([class*='size-'])]:size-4.5 sm:[&>svg:not([class*='size-'])]:size-4",
    stateClassNames.disabled,
  ),
  subButton: cn(
    "hit-area relative flex h-control-small min-w-0 items-center gap-2 overflow-hidden rounded-density-control px-2 text-density-subheadline text-foreground outline-none hover:bg-foreground/7 focus-visible:shadow-focus data-active:bg-foreground/7 data-active:font-medium [&>span:last-child]:truncate [&>svg]:pointer-events-none [&>svg]:shrink-0 [&>svg:not([class*='size-'])]:size-4",
    stateClassNames.disabled,
  ),
};

function readActiveProps(isActive: boolean) {
  const currentValue: React.AriaAttributes["aria-current"] = isActive ? "page" : undefined;
  return { "aria-current": currentValue, "data-active": isActive || undefined };
}

function useSidebarPart(
  slot: string,
  baseClassName: string,
  { className, render, ...props }: useRender.ComponentProps<"div">,
) {
  const defaultProps = { className: cn(baseClassName, className), "data-slot": slot };
  return useRender({ defaultTagName: "div", props: mergeProps<"div">(defaultProps, props), render });
}

function useSidebarAction(
  slot: string,
  placeClassName: string,
  { className, render, ...props }: useRender.ComponentProps<"button">,
) {
  const typeValue: React.ButtonHTMLAttributes<HTMLButtonElement>["type"] = render ? undefined : "button";
  const actionClassName = cn(sidebarMenuClassNames.action, placeClassName, sidebarIconCollapsed, className);
  const defaultProps = { className: actionClassName, "data-slot": slot, type: typeValue };
  return useRender({ defaultTagName: "button", props: mergeProps<"button">(defaultProps, props), render });
}

function SidebarGroup(props: useRender.ComponentProps<"div">) {
  return useSidebarPart("sidebar-group", "relative flex w-full min-w-0 flex-col p-2", props);
}

function SidebarGroupLabel(props: useRender.ComponentProps<"div">) {
  return useSidebarPart(
    "sidebar-group-label",
    cn(
      "flex h-8 shrink-0 items-center gap-2 px-2 text-density-footnote font-medium text-muted-foreground [&>svg]:pointer-events-none [&>svg]:shrink-0 [&>svg:not([class*='size-'])]:size-4",
      sidebarIconCollapsed,
    ),
    props,
  );
}

function SidebarGroupAction(props: useRender.ComponentProps<"button">) {
  return useSidebarAction("sidebar-group-action", "end-3 top-3.5", props);
}

function SidebarGroupContent(props: useRender.ComponentProps<"div">) {
  return useSidebarPart("sidebar-group-content", "w-full", props);
}

function SidebarMenu({ className, ...props }: React.ComponentProps<"ul">) {
  return (
    <ul
      className={cn("flex w-full min-w-0 flex-col gap-1 in-data-[collapsible=icon]:items-center", className)}
      data-slot="sidebar-menu"
      {...props}
    />
  );
}

function SidebarMenuItem({ className, ...props }: React.ComponentProps<"li">) {
  return <li className={cn("relative", className)} data-slot="sidebar-menu-item" {...props} />;
}

type SidebarMenuButtonProps = useRender.ComponentProps<"button"> & {
  isActive?: boolean;
  tooltip?: React.ReactNode;
};

function SidebarMenuButton({ className, isActive = false, tooltip, render, ...props }: SidebarMenuButtonProps) {
  const { isMobile, open } = useSidebar();
  const typeValue: React.ButtonHTMLAttributes<HTMLButtonElement>["type"] = render ? undefined : "button";
  const buttonClassName = cn(sidebarMenuClassNames.button, className);
  const slotProps = { "data-slot": "sidebar-menu-button", type: typeValue };
  const defaultProps = { ...readActiveProps(isActive), ...slotProps, className: buttonClassName };
  const button = useRender({ defaultTagName: "button", props: mergeProps<"button">(defaultProps, props), render });

  if (!tooltip) {
    return button;
  }
  return (
    <Tooltip disabled={open || isMobile}>
      <TooltipTrigger render={button} />
      <TooltipPopup side="inline-end">{tooltip}</TooltipPopup>
    </Tooltip>
  );
}

function SidebarMenuAction(props: useRender.ComponentProps<"button">) {
  return useSidebarAction("sidebar-menu-action", "end-1 top-1/2 -translate-y-1/2", props);
}

function SidebarMenuBadge({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      className={cn(
        "pointer-events-none absolute end-1 top-1/2 flex h-5 min-w-5 -translate-y-1/2 items-center justify-center rounded-chip px-1 text-density-footnote font-medium text-muted-foreground tabular-nums select-none",
        sidebarIconCollapsed,
        className,
      )}
      data-slot="sidebar-menu-badge"
      {...props}
    />
  );
}

function SidebarMenuSkeleton({
  className,
  showIcon = false,
  ...props
}: React.ComponentProps<"div"> & { showIcon?: boolean }) {
  return (
    <div
      className={cn("flex h-control-medium items-center gap-2 px-2", className)}
      data-slot="sidebar-menu-skeleton"
      {...props}
    >
      {showIcon && <Skeleton className="size-4" />}
      <Skeleton className={cn("h-4 max-w-3/4 flex-1", sidebarIconCollapsed)} />
    </div>
  );
}

function SidebarMenuSub({ className, ...props }: React.ComponentProps<"ul">) {
  return (
    <ul
      className={cn("ms-3.5 flex min-w-0 flex-col gap-1 border-s px-2.5 py-0.5", sidebarIconCollapsed, className)}
      data-slot="sidebar-menu-sub"
      {...props}
    />
  );
}

function SidebarMenuSubItem({ className, ...props }: React.ComponentProps<"li">) {
  return <li className={cn("relative", className)} data-slot="sidebar-menu-sub-item" {...props} />;
}

function SidebarMenuSubButton({
  className,
  isActive = false,
  render,
  ...props
}: useRender.ComponentProps<"a"> & { isActive?: boolean }) {
  const subButtonClassName = cn(sidebarMenuClassNames.subButton, className);
  const slotProps = { "data-slot": "sidebar-menu-sub-button" };
  const defaultProps = { ...readActiveProps(isActive), ...slotProps, className: subButtonClassName };

  return useRender({ defaultTagName: "a", props: mergeProps<"a">(defaultProps, props), render });
}

export {
  SidebarGroup,
  SidebarGroupAction,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuAction,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSkeleton,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  sidebarIconCollapsed,
};
