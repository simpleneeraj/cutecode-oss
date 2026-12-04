"use client";

import { mergeProps } from "@base-ui/react/merge-props";
import { useRender } from "@base-ui/react/use-render";
import { SidebarMinimalisticIcon } from "@solar-icons/react/linear/sidebar-minimalistic";
import type * as React from "react";

import { cn } from "../lib/cn";
import {
  SidebarContext,
  SidebarState,
  type SidebarStateOptions,
  useSidebar,
  useSidebarState,
} from "../lib/sidebar-context";
import { Button } from "./button";
import { Drawer, DrawerPopup, DrawerPosition, DrawerTitle } from "./drawer";
import { Input } from "./input";
import { ScrollArea } from "./scroll-area";
import { Separator } from "./separator";
import {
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
} from "./sidebar-menu";

const sidebarClassNames = {
  mobileTitle: "sr-only",
  mobileInner: "flex min-h-0 flex-1 flex-col",
  clip: "size-full overflow-hidden",
  desktopInner:
    "flex h-full w-64 flex-col transition-[visibility] duration-200 in-data-[collapsible=icon]:w-full in-data-[collapsible=offcanvas]:invisible motion-reduce:transition-none",
  contentScroll: "min-h-0 flex-1 touch-auto",
};

enum SidebarCollapsible {
  Offcanvas = "offcanvas",
  Icon = "icon",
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
        <DrawerTitle className={sidebarClassNames.mobileTitle}>Navigation</DrawerTitle>
        <aside className={sidebarClassNames.mobileInner} data-slot="sidebar-inner" {...props} />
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
      <div className={sidebarClassNames.clip} data-slot="sidebar-clip">
        <div
          className={sidebarClassNames.desktopInner}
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
  const insetClassName = cn("relative flex min-w-0 flex-1 flex-col bg-background", className);
  const defaultProps = { className: insetClassName, "data-slot": "sidebar-inset" };

  return useRender({ defaultTagName: "main", props: mergeProps<"main">(defaultProps, props), render });
}

function SidebarInput({ className, ...props }: React.ComponentProps<typeof Input>) {
  return <Input className={cn("w-full", sidebarIconCollapsed, className)} data-slot="sidebar-input" {...props} />;
}

function SidebarHeader({ className, render, ...props }: useRender.ComponentProps<"div">) {
  const headerClassName = cn("flex flex-col gap-2 p-2 in-[[data-slot=drawer-popup]]:pe-12", className);
  const defaultProps = { className: headerClassName, "data-slot": "sidebar-header" };

  return useRender({ defaultTagName: "div", props: mergeProps<"div">(defaultProps, props), render });
}

function SidebarFooter({ className, render, ...props }: useRender.ComponentProps<"div">) {
  const footerClassName = cn("mt-auto flex flex-col gap-2 p-2", className);
  const defaultProps = { className: footerClassName, "data-slot": "sidebar-footer" };

  return useRender({ defaultTagName: "div", props: mergeProps<"div">(defaultProps, props), render });
}

function SidebarSeparator({ className, ...props }: React.ComponentProps<typeof Separator>) {
  return <Separator className={cn("mx-2 w-auto", className)} data-slot="sidebar-separator" {...props} />;
}

function SidebarContent({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <ScrollArea className={sidebarClassNames.contentScroll} scrollFade>
      <div className={cn("flex flex-col gap-2", className)} data-slot="sidebar-content" {...props} />
    </ScrollArea>
  );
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
  useSidebar,
};
