"use client";

import { lazy, Suspense, useRef } from "react";

import { CalendarAnnouncer } from "../parts/live-region/announcer";
import { MonthGridView } from "../parts/month-grid/view";
import { CalendarSkeleton } from "../parts/skeleton";
import type { CalendarViewProps } from "../parts/time-grid/props";
import { TimeGridView } from "../parts/time-grid/view";
import { CalendarLayoutContext } from "../parts/viewport/layout-context";
import { useCalendarLayout } from "../parts/viewport/use-calendar-layout";
import type { RuntimeEngine } from "../plugins/runtime-context";
import type { ViewKey } from "../plugins/view-key";
import { ViewKind } from "../types";
import { BuiltInEditor } from "./built-in-editor";
import type { CalendarProps } from "./props";
import { calendarStyles } from "./style";
import { CalendarSurface, surfaceOf } from "./surface";
import { EditorKind } from "./use-event-editor";
import { useCalendarProps } from "./use-calendar-props";

type CalendarSurfaceViewProps = {
  surface: CalendarSurface;
  view: CalendarViewProps;
  renderDay: RuntimeEngine["renderDay"];
};

const AgendaView = lazy(() => import("../views/agenda").then((module) => ({ default: module.AgendaView })));

const DayView = lazy(() => import("../views/day").then((module) => ({ default: module.DayView })));

const PhoneView = lazy(() => import("../views/phone").then((module) => ({ default: module.PhoneView })));

const styles = calendarStyles();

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

function CalendarView(props: CalendarProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const { view, editor, renderDay } = useCalendarProps(props, rootRef);
  const { layout, measureRef } = useCalendarLayout(rootRef);
  const surface = surfaceOf({ view: view.navigation.view, layout, hasPluginDay: renderDay !== undefined });

  return (
    <CalendarAnnouncer>
      <CalendarLayoutContext value={layout}>
        <div ref={measureRef} className={styles} data-layout={layout} data-slot="calendar">
          <CalendarSurfaceView renderDay={renderDay} surface={surface} view={view} />
        </div>
        {editor.kind === EditorKind.BuiltIn && <BuiltInEditor editor={editor.builtIn} />}
        {editor.kind === EditorKind.Custom && <editor.Editor {...editor.editorProps} />}
      </CalendarLayoutContext>
    </CalendarAnnouncer>
  );
}

function Calendar<View extends ViewKey = ViewKey>(props: CalendarProps<View>) {
  const Host = props.plugins?.[0]?.host.Calendar;
  if (Host === undefined) {
    return <CalendarView {...props} />;
  }
  return (
    <Suspense fallback={<CalendarSkeleton view={ViewKind.Week} />}>
      <Host props={props} View={CalendarView} />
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
