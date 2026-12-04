import * as React from "react";

import { useSidebarShortcut } from "../hooks/use-sidebar-shortcut";
import { writeSidebarCookie } from "./sidebar-cookie";
import { useMediaQuery } from "./use-media-query";

export enum SidebarState {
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

export type SidebarStateOptions = {
  defaultOpen: boolean;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
};

const sidebarMobileQuery = "(width < 48rem)";

export const SidebarContext = React.createContext<SidebarContextValue | null>(null);

export function useSidebar() {
  const context = React.useContext(SidebarContext);
  if (!context) {
    throw new Error("useSidebar must be used within a SidebarProvider.");
  }
  return context;
}

export function useSidebarState({
  defaultOpen,
  open: openProp,
  onOpenChange,
}: SidebarStateOptions): SidebarContextValue {
  const isMobile = useMediaQuery(sidebarMobileQuery);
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

  useSidebarShortcut(toggleSidebar);

  const state = open ? SidebarState.Expanded : SidebarState.Collapsed;
  return { state, open, setOpen, openMobile, setOpenMobile, isMobile, toggleSidebar };
}
