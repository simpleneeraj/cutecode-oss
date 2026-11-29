"use client";

import { Button } from "@cutecode/ui/components/button";
import { Drawer, DrawerHeader, DrawerPanel, DrawerPopup, DrawerPrimitive, DrawerTitle } from "@cutecode/ui/components/drawer";
import { Sheet, SheetHeader, SheetPanel, SheetPopup, SheetTitle, SheetTrigger } from "@cutecode/ui/components/sheet";
import { SidebarMinimalisticIcon } from "@solar-icons/react/linear/sidebar-minimalistic";
import { useCallback, useId, useRef, useState, type RefObject } from "react";

import { SidebarPlacement } from "../../calendar/surface";
import { resolveSettings, textDirectionOf } from "../../locale";
import { CalendarSidebar } from "../../parts/sidebar";
import type { CalendarSidebarProps, CalendarVisibility } from "../../parts/sidebar/props";
import { listenForSearchOpen, searchFieldIn } from "../../parts/sidebar/search-opener";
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

type SidebarOverlayProps = SidebarDrawerProps & {
  focusHandoff: RefObject<boolean>;
};

enum SidebarOpening {
  Closed = "closed",
  Browse = "browse",
  Search = "search",
}

const sidebarAreaCopy = {
  showSidebar: "Show calendars",
  sidebarTitle: "Calendars",
};

const focusableSelector = "button, input, [tabindex]:not([tabindex='-1'])";

const styles = sidebarAreaStyles();

function sheetSideOf(direction: TextDirection) {
  return direction === TextDirection.RightToLeft ? "right" : "left";
}

function sidebarPropsOf({ calendar, visibility }: SidebarDrawerProps, beforeOpen?: () => void): CalendarSidebarProps {
  const openEvent: CalendarSidebarProps["onEventOpen"] = (occurrence, anchor) => {
    if (beforeOpen === undefined) {
      calendar.actions.onEventOpen(occurrence, anchor);
      return;
    }
    beforeOpen();
    calendar.actions.onEventOpen(occurrence);
  };
  const data = { ...calendar.data, status: calendar.status };
  return { data, navigation: calendar.navigation, visibility, options: calendar.options, onEventOpen: openEvent };
}

function useSidebarOpening(focusHandoff?: RefObject<boolean>) {
  const [opening, setOpening] = useState(SidebarOpening.Closed);
  const popupId = useId();
  const openerRef = useCallback(
    (element: HTMLElement | null) => listenForSearchOpen(element, () => setOpening(SidebarOpening.Search)),
    [],
  );
  const popupRef = useCallback(
    (element: HTMLDivElement | null) => {
      if (element === null || focusHandoff === undefined) {
        return undefined;
      }
      return () => {
        focusHandoff.current = element.contains(element.ownerDocument.activeElement);
      };
    },
    [focusHandoff],
  );
  const isSearch = opening === SidebarOpening.Search;
  return {
    isOpen: opening !== SidebarOpening.Closed,
    onOpenChange: (open: boolean) => setOpening(open ? SidebarOpening.Browse : SidebarOpening.Closed),
    close: () => setOpening(SidebarOpening.Closed),
    initialFocus: isSearch ? () => searchFieldIn(document.getElementById(popupId)) : true,
    popupId,
    openerRef,
    popupRef,
  };
}

function takeFocus(element: HTMLElement | null, focusHandoff: RefObject<boolean>) {
  if (element === null || !focusHandoff.current) {
    return;
  }
  focusHandoff.current = false;
  const target = element.querySelector<HTMLElement>(focusableSelector) ?? element;
  target.focus();
}

function SidebarOverlay({ focusHandoff, ...sidebar }: SidebarOverlayProps) {
  const { openerRef, popupRef, ...opening } = useSidebarOpening(focusHandoff);
  const direction = textDirectionOf(resolveSettings(sidebar.calendar.options).locale);
  const trigger = (
    <Button
      ref={openerRef}
      aria-label={sidebarAreaCopy.showSidebar}
      className={styles.trigger()}
      data-calendar-search-opener=""
      size="icon"
      variant="glass"
    />
  );

  return (
    <Sheet onOpenChange={opening.onOpenChange} open={opening.isOpen}>
      <SheetTrigger render={trigger}>
        <SidebarMinimalisticIcon aria-hidden="true" />
      </SheetTrigger>
      <SheetPopup
        ref={popupRef}
        className={styles.sheet()}
        id={opening.popupId}
        initialFocus={opening.initialFocus}
        side={sheetSideOf(direction)}
        variant="inset"
      >
        <SheetHeader>
          <SheetTitle>{sidebarAreaCopy.sidebarTitle}</SheetTitle>
        </SheetHeader>
        <SheetPanel>
          <CalendarSidebar {...sidebarPropsOf(sidebar, opening.close)} />
        </SheetPanel>
      </SheetPopup>
    </Sheet>
  );
}

function SidebarArea({ placement, ...sidebar }: SidebarAreaProps) {
  const focusHandoff = useRef(false);
  if (placement === SidebarPlacement.Overlay) {
    return <SidebarOverlay {...sidebar} focusHandoff={focusHandoff} />;
  }
  return (
    <aside
      ref={(element) => takeFocus(element, focusHandoff)}
      aria-label={sidebarAreaCopy.sidebarTitle}
      className={styles.pane()}
      data-slot="calendar-sidebar-pane"
      tabIndex={-1}
    >
      <CalendarSidebar {...sidebarPropsOf(sidebar)} />
    </aside>
  );
}

function SidebarDrawer(sidebar: SidebarDrawerProps) {
  const { openerRef, popupRef, ...opening } = useSidebarOpening();
  const trigger = (
    <Button
      ref={openerRef}
      aria-label={sidebarAreaCopy.showSidebar}
      data-calendar-search-opener=""
      size="icon"
      variant="ghost"
    />
  );

  return (
    <Drawer onOpenChange={opening.onOpenChange} open={opening.isOpen}>
      <DrawerPrimitive.Trigger render={trigger}>
        <SidebarMinimalisticIcon aria-hidden="true" />
      </DrawerPrimitive.Trigger>
      <DrawerPopup ref={popupRef} id={opening.popupId} initialFocus={opening.initialFocus}>
        <DrawerHeader>
          <DrawerTitle>{sidebarAreaCopy.sidebarTitle}</DrawerTitle>
        </DrawerHeader>
        <DrawerPanel>
          <CalendarSidebar {...sidebarPropsOf(sidebar, opening.close)} />
        </DrawerPanel>
      </DrawerPopup>
    </Drawer>
  );
}

export { SidebarArea, SidebarDrawer };
