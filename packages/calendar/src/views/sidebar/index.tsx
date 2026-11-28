"use client";

import { Button } from "@cutecode/ui/components/button";
import { Drawer, DrawerHeader, DrawerPanel, DrawerPopup, DrawerPrimitive, DrawerTitle } from "@cutecode/ui/components/drawer";
import { Sheet, SheetHeader, SheetPanel, SheetPopup, SheetTitle, SheetTrigger } from "@cutecode/ui/components/sheet";
import { SidebarMinimalisticIcon } from "@solar-icons/react/linear/sidebar-minimalistic";
import { useState } from "react";

import { SidebarPlacement } from "../../calendar/surface";
import { resolveSettings, textDirectionOf } from "../../locale";
import { CalendarSidebar } from "../../parts/sidebar";
import type { CalendarSidebarProps, CalendarVisibility } from "../../parts/sidebar/props";
import type { CalendarViewProps } from "../../parts/time-grid/props";
import { TextDirection } from "../../types";
import { sidebarAreaStyles } from "./style";

type SidebarDrawerProps = {
  calendar: CalendarViewProps;
  visibility: CalendarVisibility;
};

type SidebarAreaProps = SidebarDrawerProps & {
  placement: SidebarPlacement;
};

const sidebarAreaCopy = {
  showSidebar: "Show calendars",
  sidebarTitle: "Calendars",
};

const styles = sidebarAreaStyles();

function sheetSideOf(direction: TextDirection) {
  return direction === TextDirection.RightToLeft ? "right" : "left";
}

function sidebarPropsOf({ calendar, visibility }: SidebarDrawerProps, beforeOpen?: () => void): CalendarSidebarProps {
  const openEvent: CalendarSidebarProps["onEventOpen"] = (occurrence) => {
    beforeOpen?.();
    calendar.actions.onEventOpen(occurrence);
  };
  return { data: calendar.data, navigation: calendar.navigation, visibility, options: calendar.options, onEventOpen: openEvent };
}

function SidebarOverlay(sidebar: SidebarDrawerProps) {
  const [isOpen, setIsOpen] = useState(false);
  const direction = textDirectionOf(resolveSettings(sidebar.calendar.options).locale);

  return (
    <Sheet onOpenChange={setIsOpen} open={isOpen}>
      <SheetTrigger render={<Button aria-label={sidebarAreaCopy.showSidebar} className={styles.trigger()} size="icon" variant="glass" />}>
        <SidebarMinimalisticIcon aria-hidden="true" />
      </SheetTrigger>
      <SheetPopup className={styles.sheet()} side={sheetSideOf(direction)} variant="inset">
        <SheetHeader>
          <SheetTitle>{sidebarAreaCopy.sidebarTitle}</SheetTitle>
        </SheetHeader>
        <SheetPanel>
          <CalendarSidebar {...sidebarPropsOf(sidebar, () => setIsOpen(false))} />
        </SheetPanel>
      </SheetPopup>
    </Sheet>
  );
}

function SidebarArea({ placement, ...sidebar }: SidebarAreaProps) {
  if (placement === SidebarPlacement.Overlay) {
    return <SidebarOverlay {...sidebar} />;
  }
  return (
    <aside aria-label={sidebarAreaCopy.sidebarTitle} className={styles.pane()} data-slot="calendar-sidebar-pane">
      <CalendarSidebar {...sidebarPropsOf(sidebar)} />
    </aside>
  );
}

function SidebarDrawer(sidebar: SidebarDrawerProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <Drawer onOpenChange={setIsOpen} open={isOpen}>
      <DrawerPrimitive.Trigger render={<Button aria-label={sidebarAreaCopy.showSidebar} size="icon" variant="ghost" />}>
        <SidebarMinimalisticIcon aria-hidden="true" />
      </DrawerPrimitive.Trigger>
      <DrawerPopup>
        <DrawerHeader>
          <DrawerTitle>{sidebarAreaCopy.sidebarTitle}</DrawerTitle>
        </DrawerHeader>
        <DrawerPanel>
          <CalendarSidebar {...sidebarPropsOf(sidebar, () => setIsOpen(false))} />
        </DrawerPanel>
      </DrawerPopup>
    </Drawer>
  );
}

export { SidebarArea, SidebarDrawer };
