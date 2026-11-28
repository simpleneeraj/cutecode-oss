"use client";

import { lazy, Suspense, useRef } from "react";

import { CalendarAnnouncer } from "../parts/live-region/announcer";
import { MonthGridView } from "../parts/month-grid/view";
import { CalendarSkeleton } from "../parts/skeleton";
import { TimeGridView } from "../parts/time-grid/view";
import type { ViewKey } from "../plugins/view-key";
import { ViewKind } from "../types";
import { BuiltInEditor } from "./built-in-editor";
import type { CalendarProps } from "./props";
import { calendarStyles } from "./style";
import { EditorKind } from "./use-event-editor";
import { useCalendarProps } from "./use-calendar-props";

const AgendaView = lazy(() => import("../views/agenda").then((module) => ({ default: module.AgendaView })));

const styles = calendarStyles();

function CalendarView(props: CalendarProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const { view, editor, renderDay } = useCalendarProps(props, rootRef);
  const kind = view.navigation.view;
  const isMonth = kind === ViewKind.Month;
  const isAgenda = kind === ViewKind.Agenda;
  const isPluginDay = kind === ViewKind.Day && renderDay !== undefined;
  const isTimeGrid = !isMonth && !isAgenda && !isPluginDay;

  return (
    <CalendarAnnouncer>
      <div ref={rootRef} className={styles} data-slot="calendar">
        {isMonth && <MonthGridView calendar={view} />}
        {isAgenda && (
          <Suspense fallback={<CalendarSkeleton view={kind} />}>
            <AgendaView {...view} />
          </Suspense>
        )}
        {isPluginDay && renderDay(view)}
        {isTimeGrid && <TimeGridView calendar={view} kind={kind === ViewKind.Day ? ViewKind.Day : ViewKind.Week} />}
      </div>
      {editor.kind === EditorKind.BuiltIn && <BuiltInEditor editor={editor.builtIn} />}
      {editor.kind === EditorKind.Custom && <editor.Editor {...editor.editorProps} />}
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
