"use client";

import { Skeleton } from "@cutecode/ui/components/skeleton";
import { lazy, Suspense, useRef, type ReactNode } from "react";

import { SidebarSlotContext } from "../parts/calendar-toolbar/sidebar-slot";
import { CalendarAnnouncer } from "../parts/live-region/announcer";
import { MonthGridView } from "../parts/month-grid/view";
import type { CalendarVisibility } from "../parts/sidebar/props";
import { CalendarSkeleton } from "../parts/skeleton";
import type { CalendarViewProps } from "../parts/time-grid/props";
import { TimeGridView } from "../parts/time-grid/view";
import { CalendarLayoutContext } from "../parts/viewport/layout-context";
import { useCalendarLayout } from "../parts/viewport/use-calendar-layout";
import { PluginCalendar } from "../plugins/plugin-host";
import type { RuntimeEngine } from "../plugins/runtime-context";
import type { ViewKey } from "../plugins/view-key";
import { ViewKind } from "../types";
import { sidebarAreaStyles } from "../views/sidebar/style";
import { BuiltInEditor } from "./built-in-editor";
import type { CalendarProps } from "./props";
import { calendarStyles } from "./style";
import { CalendarSurface, SidebarPlacement, sidebarPlacementOf, surfaceOf } from "./surface";
import { EditorKind } from "./use-event-editor";
import { useCalendarProps } from "./use-calendar-props";

type CalendarSurfaceViewProps = {
  surface: CalendarSurface;
  view: CalendarViewProps;
  renderDay: RuntimeEngine["renderDay"];
};

type SidebarShellProps = {
  calendar: CalendarViewProps;
  visibility: CalendarVisibility;
  placement: SidebarPlacement;
  children: ReactNode;
};

type SidebarFallbackProps = {
  placement: SidebarPlacement;
};

const AgendaView = lazy(() => import("../views/agenda").then((module) => ({ default: module.AgendaView })));

const DayView = lazy(() => import("../views/day").then((module) => ({ default: module.DayView })));

const PhoneView = lazy(() => import("../views/phone").then((module) => ({ default: module.PhoneView })));

const SidebarArea = lazy(() => import("../views/sidebar").then((module) => ({ default: module.SidebarArea })));

const SidebarDrawer = lazy(() => import("../views/sidebar").then((module) => ({ default: module.SidebarDrawer })));

const styles = calendarStyles();

const sidebarStyles = sidebarAreaStyles();

function CalendarSurfaceView({ surface, view, renderDay }: CalendarSurfaceViewProps) {
  switch (surface) {
    case CalendarSurface.Month:
      return <MonthGridView calendar={view} />;
    case CalendarSurface.Agenda:
      return (
        <Suspense fallback={<CalendarSkeleton view={ViewKind.Agenda} />}>
          <AgendaView {...view} />
        </Suspense>
      );
    case CalendarSurface.PluginDay:
      return renderDay?.(view);
    case CalendarSurface.Day:
      return (
        <Suspense fallback={<CalendarSkeleton view={ViewKind.Day} />}>
          <DayView {...view} />
        </Suspense>
      );
    case CalendarSurface.Phone:
      return (
        <Suspense fallback={<CalendarSkeleton view={ViewKind.Day} />}>
          <PhoneView calendar={view} />
        </Suspense>
      );
    case CalendarSurface.Week:
      return <TimeGridView calendar={view} kind={ViewKind.Week} />;
  }
}

function SidebarFallback({ placement }: SidebarFallbackProps) {
  if (placement === SidebarPlacement.Pane) {
    return (
      <div aria-hidden="true" className={sidebarStyles.pane()}>
        <Skeleton className={sidebarStyles.placeholder()} />
      </div>
    );
  }
  return <Skeleton aria-hidden="true" className={sidebarStyles.triggerPlaceholder()} />;
}

function SidebarShell({ calendar, visibility, placement, children }: SidebarShellProps) {
  if (placement === SidebarPlacement.None) {
    return children;
  }
  const isDrawer = placement === SidebarPlacement.Drawer;
  const drawerSlot = isDrawer && (
    <Suspense fallback={<SidebarFallback placement={placement} />}>
      <SidebarDrawer calendar={calendar} visibility={visibility} />
    </Suspense>
  );
  return (
    <SidebarSlotContext value={drawerSlot}>
      <div className={sidebarStyles.shell({ isPane: placement === SidebarPlacement.Pane })} data-calendar-sidebar={placement}>
        {!isDrawer && (
          <Suspense fallback={<SidebarFallback placement={placement} />}>
            <SidebarArea calendar={calendar} placement={placement} visibility={visibility} />
          </Suspense>
        )}
        <div className={sidebarStyles.main()}>{children}</div>
      </div>
    </SidebarSlotContext>
  );
}

function CalendarBody(props: CalendarProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const { view, editor, renderDay, visibility } = useCalendarProps(props, rootRef);
  const { layout, isMeasured, measureRef } = useCalendarLayout(rootRef);
  const surface = surfaceOf({ view: view.navigation.view, layout, hasPluginDay: renderDay !== undefined });
  const placement = sidebarPlacementOf(layout, props.sidebar === true);

  return (
    <CalendarLayoutContext value={layout}>
      <div ref={measureRef} className={styles} data-layout={layout} data-measured={isMeasured ? "" : undefined} data-slot="calendar">
        <SidebarShell calendar={view} placement={placement} visibility={visibility}>
          <CalendarSurfaceView renderDay={renderDay} surface={surface} view={view} />
        </SidebarShell>
      </div>
      {editor.kind === EditorKind.BuiltIn && <BuiltInEditor editor={editor.builtIn} />}
      {editor.kind === EditorKind.Custom && <editor.Editor {...editor.editorProps} />}
    </CalendarLayoutContext>
  );
}

function CalendarView(props: CalendarProps) {
  return (
    <CalendarAnnouncer>
      <CalendarBody {...props} />
    </CalendarAnnouncer>
  );
}

function Calendar<View extends ViewKey = ViewKey>(props: CalendarProps<View>) {
  const hasPlugins = (props.plugins?.length ?? 0) > 0;
  if (!hasPlugins) {
    return <CalendarView {...props} />;
  }
  return (
    <Suspense fallback={<CalendarSkeleton view={ViewKind.Week} />}>
      <PluginCalendar props={props} View={CalendarView} />
    </Suspense>
  );
}

export { Calendar };
export { getVisibleRange, type VisibleRangeInput } from "./get-visible-range";
export {
  EventEditorMode,
  type CalendarEventChange,
  type CalendarEventData,
  type CalendarEventDelete,
  type CalendarEventInput,
  type CalendarEventOccurrence,
  type CalendarInput,
  type CalendarProps,
  type CalendarSlot,
  type DateInput,
  type EventEditorDraft,
  type EventEditorProps,
  type NewCalendarEvent,
  type TemporalLike,
  type VisibleRange,
} from "./props";
export { HourZoom } from "../parts/time-grid/props";
export { CalendarStatusKind, type CalendarStatus } from "../parts/state/status";
export {
  CalendarTone,
  ChangeScope,
  ChangeSource,
  EventFieldKind,
  HourCycle,
  ViewKind,
  type EventField,
  type EventMeta,
} from "../types";
