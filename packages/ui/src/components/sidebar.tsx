"use client";

import { mergeProps } from "@base-ui/react/merge-props";
import { useRender } from "@base-ui/react/use-render";
import { SidebarMinimalisticIcon } from "@solar-icons/react/linear/sidebar-minimalistic";
import * as React from "react";

import { cn } from "../lib/cn";
import { writeSidebarCookie } from "../lib/sidebar-cookie";
import { useMediaQuery } from "../lib/use-media-query";
import { Button } from "./button";
import { Drawer, DrawerPopup, DrawerPosition, DrawerTitle } from "./drawer";
import { Input } from "./input";
import { ScrollArea } from "./scroll-area";
import { Separator } from "./separator";
import { Skeleton } from "./skeleton";
import { stateClassNames } from "./state-classes";
import { Tooltip, TooltipPopup, TooltipTrigger } from "./tooltip";

enum SidebarCollapsible {
  Offcanvas = "offcanvas",
  Icon = "icon",
}

enum SidebarState {
  Expanded = "expanded",
  Collapsed = "collapsed",
}

type SidebarContextValue = {
  state: SidebarState;
  open: boolean;
  setOpen: (open: boolean) => void;
  openMobile: boolean;
  setOpenMobile: (open: boolean) => void;
  isMobile: boolean;
  toggleSidebar: () => void;
};

type ShortcutEvent = Pick<
  KeyboardEvent,
  "key" | "metaKey" | "ctrlKey" | "shiftKey" | "altKey" | "defaultPrevented" | "target" | "preventDefault"
>;

type ShortcutTarget = {
  addEventListener: (type: "keydown", listener: (event: ShortcutEvent) => void) => void;
  removeEventListener: (type: "keydown", listener: (event: ShortcutEvent) => void) => void;
};

const sidebarSettings = {
  mobileQuery: "(width < 48rem)",
  shortcutKey: "b",
};

const iconCollapsed = "in-data-[collapsible=icon]:hidden";

const menuButtonClassName = cn(
  "hit-area relative flex h-control-medium w-full min-w-0 items-center gap-2 overflow-hidden rounded-density-control px-2 text-start text-density-body text-foreground outline-none hover:bg-foreground/7 focus-visible:shadow-focus in-data-[collapsible=icon]:size-control-medium in-data-[collapsible=icon]:justify-center in-data-[collapsible=icon]:px-0 in-[[data-slot=sidebar-menu-item]:has([data-slot=sidebar-menu-action],[data-slot=sidebar-menu-badge])]:pe-8 data-active:bg-foreground/7 data-active:font-medium in-data-[collapsible=icon]:[&>span]:hidden [&>span:last-child]:truncate [&>svg]:shrink-0 [&>svg:not([class*='opacity-'])]:opacity-80 [&>svg:not([class*='size-'])]:size-4.5 sm:[&>svg:not([class*='size-'])]:size-4",
  stateClassNames.disabled,
);

const SidebarContext = React.createContext<SidebarContextValue | null>(null);

function useSidebar() {
  const context = React.useContext(SidebarContext);
  if (!context) {
    throw new Error("useSidebar must be used within a SidebarProvider.");
  }
  return context;
}

function isEditableTarget(target: EventTarget | null) {
  const isElement = typeof HTMLElement !== "undefined" && target instanceof HTMLElement;
  if (!isElement) {
    return false;
  }
  return target.isContentEditable || target.matches("input, textarea, select");
}

function listenForSidebarShortcut(target: ShortcutTarget, toggle: () => void) {
  function handleKeyDown(event: ShortcutEvent) {
    const hasOnlyModifier = (event.metaKey || event.ctrlKey) && !event.shiftKey && !event.altKey;
    const isShortcut = event.key.toLowerCase() === sidebarSettings.shortcutKey && hasOnlyModifier;
    const isHandled = event.defaultPrevented || isEditableTarget(event.target);
    if (!isShortcut || isHandled) {
      return;
    }
    event.preventDefault();
    toggle();
  }

  target.addEventListener("keydown", handleKeyDown);
  return () => target.removeEventListener("keydown", handleKeyDown);
}

type SidebarStateOptions = {
  defaultOpen: boolean;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
};

function useSidebarState({ defaultOpen, open: openProp, onOpenChange }: SidebarStateOptions): SidebarContextValue {
  const isMobile = useMediaQuery(sidebarSettings.mobileQuery);
  const [openMobile, setOpenMobile] = React.useState(false);
  const [previousIsMobile, setPreviousIsMobile] = React.useState(isMobile);
  const [uncontrolledOpen, setUncontrolledOpen] = React.useState(defaultOpen);
  const open = openProp ?? uncontrolledOpen;

  if (previousIsMobile !== isMobile) {
    setPreviousIsMobile(isMobile);
    setOpenMobile(false);
  }

  const setOpen = React.useCallback(
    (nextOpen: boolean) => {
      setUncontrolledOpen(nextOpen);
      onOpenChange?.(nextOpen);
      writeSidebarCookie(nextOpen);
    },
    [onOpenChange],
  );

  const toggleSidebar = React.useCallback(() => {
    if (isMobile) {
      setOpenMobile((current) => !current);
      return;
    }
    setOpen(!open);
  }, [isMobile, open, setOpen]);

  React.useEffect(() => listenForSidebarShortcut(window, toggleSidebar), [toggleSidebar]);

  const state = open ? SidebarState.Expanded : SidebarState.Collapsed;
  return { state, open, setOpen, openMobile, setOpenMobile, isMobile, toggleSidebar };
}

function SidebarProvider({
  defaultOpen = true,
  open,
  onOpenChange,
  className,
  ...props
}: React.ComponentProps<"div"> & Partial<SidebarStateOptions>) {
  const value = useSidebarState({ defaultOpen, open, onOpenChange });

  return (
    <SidebarContext value={value}>
      <div className={cn("flex min-h-dvh w-full", className)} data-slot="sidebar-wrapper" {...props} />
    </SidebarContext>
  );
}

function SidebarMobile({ className, ...props }: React.ComponentProps<"aside">) {
  const { openMobile, setOpenMobile } = useSidebar();

  return (
    <Drawer onOpenChange={setOpenMobile} open={openMobile} position={DrawerPosition.Left}>
      <DrawerPopup className={cn("bg-card", className)} data-mobile="">
        <DrawerTitle className="sr-only">Navigation</DrawerTitle>
        <aside className="flex min-h-0 flex-1 flex-col" data-slot="sidebar-inner" {...props} />
      </DrawerPopup>
    </Drawer>
  );
}

function SidebarDesktop({
  collapsible,
  className,
  children,
  ...props
}: React.ComponentProps<"aside"> & { collapsible: SidebarCollapsible }) {
  const { open, state } = useSidebar();

  return (
    <aside
      className={cn(
        "sticky top-0 hidden h-dvh max-h-full w-64 shrink-0 border-e bg-card text-foreground transition-[width] duration-200 ease-drawer data-[collapsible=icon]:w-14 data-[collapsible=offcanvas]:w-0 data-[collapsible=offcanvas]:border-e-0 motion-reduce:transition-none md:flex",
        className,
      )}
      data-collapsible={open ? undefined : collapsible}
      data-slot="sidebar"
      data-state={state}
      {...props}
    >
      <div className="size-full overflow-hidden" data-slot="sidebar-clip">
        <div
          className="flex h-full w-64 flex-col transition-[visibility] duration-200 in-data-[collapsible=icon]:w-full in-data-[collapsible=offcanvas]:invisible motion-reduce:transition-none"
          data-slot="sidebar-inner"
        >
          {children}
        </div>
      </div>
    </aside>
  );
}

function Sidebar({
  collapsible = SidebarCollapsible.Offcanvas,
  ...props
}: React.ComponentProps<"aside"> & { collapsible?: SidebarCollapsible }) {
  const { isMobile } = useSidebar();

  if (isMobile) {
    return <SidebarMobile {...props} />;
  }
  return <SidebarDesktop collapsible={collapsible} {...props} />;
}

function SidebarTrigger({ onClick, ...props }: React.ComponentProps<typeof Button>) {
  const { isMobile, open, openMobile, toggleSidebar } = useSidebar();

  return (
    <Button
      aria-expanded={isMobile ? openMobile : open}
      aria-label="Toggle sidebar"
      data-slot="sidebar-trigger"
      onClick={(event) => {
        onClick?.(event);
        toggleSidebar();
      }}
      size="icon"
      variant="ghost"
      {...props}
    >
      <SidebarMinimalisticIcon aria-hidden="true" />
    </Button>
  );
}

function SidebarRail({ className, ...props }: React.ComponentProps<"button">) {
  const { toggleSidebar } = useSidebar();

  return (
    <button
      aria-label="Toggle sidebar"
      className={cn(
        "visible absolute inset-y-0 end-0 z-20 hidden w-2 cursor-ew-resize after:absolute after:inset-y-0 after:end-0 after:w-px hover:after:bg-foreground/16 in-data-[collapsible=offcanvas]:-end-2 md:flex",
        className,
      )}
      data-slot="sidebar-rail"
      onClick={toggleSidebar}
      tabIndex={-1}
      type="button"
      {...props}
    />
  );
}

function SidebarInset({ className, render, ...props }: useRender.ComponentProps<"main">) {
  const defaultProps = {
    className: cn("relative flex min-w-0 flex-1 flex-col bg-background", className),
    "data-slot": "sidebar-inset",
  };

  return useRender({ defaultTagName: "main", props: mergeProps<"main">(defaultProps, props), render });
}

function SidebarInput({ className, ...props }: React.ComponentProps<typeof Input>) {
  return <Input className={cn("w-full", iconCollapsed, className)} data-slot="sidebar-input" {...props} />;
}

function SidebarHeader({ className, render, ...props }: useRender.ComponentProps<"div">) {
  const defaultProps = {
    className: cn("flex flex-col gap-2 p-2 in-[[data-slot=drawer-popup]]:pe-12", className),
    "data-slot": "sidebar-header",
  };

  return useRender({ defaultTagName: "div", props: mergeProps<"div">(defaultProps, props), render });
}

function SidebarFooter({ className, render, ...props }: useRender.ComponentProps<"div">) {
  const defaultProps = {
    className: cn("mt-auto flex flex-col gap-2 p-2", className),
    "data-slot": "sidebar-footer",
  };

  return useRender({ defaultTagName: "div", props: mergeProps<"div">(defaultProps, props), render });
}

function SidebarSeparator({ className, ...props }: React.ComponentProps<typeof Separator>) {
  return <Separator className={cn("mx-2 w-auto", className)} data-slot="sidebar-separator" {...props} />;
}

function SidebarContent({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <ScrollArea className="min-h-0 flex-1 touch-auto" scrollFade>
      <div className={cn("flex flex-col gap-2", className)} data-slot="sidebar-content" {...props} />
    </ScrollArea>
  );
}

function SidebarGroup({ className, render, ...props }: useRender.ComponentProps<"div">) {
  const defaultProps = {
    className: cn("relative flex w-full min-w-0 flex-col p-2", className),
    "data-slot": "sidebar-group",
  };

  return useRender({ defaultTagName: "div", props: mergeProps<"div">(defaultProps, props), render });
}

function SidebarGroupLabel({ className, render, ...props }: useRender.ComponentProps<"div">) {
  const defaultProps = {
    className: cn(
      "flex h-8 shrink-0 items-center px-2 text-density-footnote font-medium text-muted-foreground",
      iconCollapsed,
      className,
    ),
    "data-slot": "sidebar-group-label",
  };

  return useRender({ defaultTagName: "div", props: mergeProps<"div">(defaultProps, props), render });
}

function SidebarGroupAction({ className, render, ...props }: useRender.ComponentProps<"button">) {
  const typeValue: React.ButtonHTMLAttributes<HTMLButtonElement>["type"] = render ? undefined : "button";
  const defaultProps = {
    className: cn(
      "hit-area absolute end-3 top-3.5 flex size-6 items-center justify-center rounded-chip text-muted-foreground outline-none hover:bg-foreground/7 hover:text-foreground focus-visible:shadow-focus [&>svg]:shrink-0 [&>svg:not([class*='size-'])]:size-4",
      iconCollapsed,
      className,
    ),
    "data-slot": "sidebar-group-action",
    type: typeValue,
  };

  return useRender({ defaultTagName: "button", props: mergeProps<"button">(defaultProps, props), render });
}

function SidebarGroupContent({ className, render, ...props }: useRender.ComponentProps<"div">) {
  const defaultProps = {
    className: cn("w-full", className),
    "data-slot": "sidebar-group-content",
  };

  return useRender({ defaultTagName: "div", props: mergeProps<"div">(defaultProps, props), render });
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
  const currentValue: React.AriaAttributes["aria-current"] = isActive ? "page" : undefined;
  const defaultProps = {
    className: cn(menuButtonClassName, className),
    "aria-current": currentValue,
    "data-active": isActive || undefined,
    "data-slot": "sidebar-menu-button",
    type: typeValue,
  };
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

function SidebarMenuAction({ className, render, ...props }: useRender.ComponentProps<"button">) {
  const typeValue: React.ButtonHTMLAttributes<HTMLButtonElement>["type"] = render ? undefined : "button";
  const defaultProps = {
    className: cn(
      "hit-area absolute end-1 top-1/2 flex size-6 -translate-y-1/2 items-center justify-center rounded-chip text-muted-foreground outline-none hover:bg-foreground/7 hover:text-foreground focus-visible:shadow-focus [&>svg]:shrink-0 [&>svg:not([class*='size-'])]:size-4",
      iconCollapsed,
      className,
    ),
    "data-slot": "sidebar-menu-action",
    type: typeValue,
  };

  return useRender({ defaultTagName: "button", props: mergeProps<"button">(defaultProps, props), render });
}

function SidebarMenuBadge({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      className={cn(
        "pointer-events-none absolute end-1 top-1/2 flex h-5 min-w-5 -translate-y-1/2 items-center justify-center rounded-chip px-1 text-density-footnote font-medium text-muted-foreground tabular-nums select-none",
        iconCollapsed,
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
      <Skeleton className={cn("h-4 max-w-3/4 flex-1", iconCollapsed)} />
    </div>
  );
}

function SidebarMenuSub({ className, ...props }: React.ComponentProps<"ul">) {
  return (
    <ul
      className={cn("ms-3.5 flex min-w-0 flex-col gap-1 border-s px-2.5 py-0.5", iconCollapsed, className)}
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
  const currentValue: React.AriaAttributes["aria-current"] = isActive ? "page" : undefined;
  const defaultProps = {
    className: cn(
      "hit-area relative flex h-control-small min-w-0 items-center gap-2 overflow-hidden rounded-density-control px-2 text-density-subheadline text-foreground outline-none hover:bg-foreground/7 focus-visible:shadow-focus data-active:bg-foreground/7 data-active:font-medium [&>span:last-child]:truncate [&>svg]:shrink-0 [&>svg:not([class*='size-'])]:size-4",
      stateClassNames.disabled,
      className,
    ),
    "aria-current": currentValue,
    "data-active": isActive || undefined,
    "data-slot": "sidebar-menu-sub-button",
  };

  return useRender({ defaultTagName: "a", props: mergeProps<"a">(defaultProps, props), render });
}

export {
  Sidebar,
  SidebarCollapsible,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupAction,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInput,
  SidebarInset,
  SidebarMenu,
  SidebarMenuAction,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSkeleton,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  SidebarProvider,
  SidebarRail,
  SidebarSeparator,
  SidebarState,
  SidebarTrigger,
  listenForSidebarShortcut,
  useSidebar,
};
