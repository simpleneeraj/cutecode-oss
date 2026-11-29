import { use, useEffect, useEffectEvent, useMemo, type RefObject } from "react";

import { resolveSettings } from "../locale";
import { editorAnchorOf } from "../parts/quick-event/anchor";
import { useAnnouncer } from "../parts/live-region/use-announcer";
import { draftOf } from "../parts/quick-event/session";
import { QuickEventMode, type NewEventSlot, type QuickEventContext } from "../parts/quick-event/target";
import { CalendarStatusKind, type CalendarStatus } from "../parts/state/status";
import type { CalendarActions, CalendarViewProps, TimeGridOptions } from "../parts/time-grid/props";
import { useFlatEvents } from "../family/flat/use-flat-events";
import type { CalendarVisibility } from "../parts/sidebar/props";
import { PluginRuntimeContext, type RuntimeEngine } from "../plugins/runtime-context";
import {
  AnnouncementKind,
  ChangeScope,
  type CalendarEvent,
  type DropConstraint,
  type EventChange,
  type EventOccurrence,
  type ViewSettings,
} from "../types";
import { shownCalendarsOf, useCalendarVisibility, type VisibilityOverrides } from "./visibility";
import { editorAccessOf, fieldValuesOf, withBaseCalendar } from "./editor";
import { shownRangeOf, visibleRangeOf } from "./get-visible-range";
import { changeOutput, createLookup, dataOfEvent, occurrenceOutput, slotOutput, type EventLookup } from "./lookup";
import { lockedEventConstraint, primaryCalendarIdOf, toIsoString } from "./normalize-event";
import {
  OptimisticKind,
  createdInputsOf,
  eventsWithChanges,
  useOptimisticChanges,
  type OptimisticEdit,
} from "./optimistic-changes";
import type { CalendarProps, VisibleRange } from "./props";
import { useZoneSettings } from "./settings";
import { weekdayOfIndex, type SystemSettings } from "./system-settings";
import { useCalendarNavigation } from "./use-calendar-navigation";
import {
  attempt,
  deleteEvent,
  editorBindingOf,
  useEventEditor,
  type EditorBinding,
  type EditorSetup,
  type EventEditor,
} from "./use-event-editor";

export type CalendarBinding = {
  view: CalendarViewProps;
  editor: EditorBinding;
  renderDay: RuntimeEngine["renderDay"];
  visibility: CalendarVisibility;
};

type DataSetup = {
  timeZone: string;
  engine: RuntimeEngine;
  overrides: VisibilityOverrides;
  refuse: (title: string) => void;
};

type ActionSetup = EditorSetup & {
  editor: EventEditor;
  root: RefObject<HTMLElement | null>;
  events: CalendarEvent[];
};

const calendarDefaults = {
  dayStart: "00:00",
  dayEnd: "24:00",
  eventTitle: "the event",
};

const noConstraints: DropConstraint[] = [];

const loadingStatus: CalendarStatus = { kind: CalendarStatusKind.Loading };

function useViewSettings(props: CalendarProps, zone: SystemSettings): ViewSettings {
  const { locale, timeZone } = zone;
  const { weekStartsOn, hourCycle, businessHours } = props;
  return useMemo(
    () => resolveSettings({ locale, timeZone, weekStartsOn: weekdayOfIndex(weekStartsOn), hourCycle, workingHours: businessHours }),
    [locale, timeZone, weekStartsOn, hourCycle, businessHours],
  );
}

function refusedTitleOf(edit: OptimisticEdit, events: CalendarEvent[]): string {
  if (edit.kind !== OptimisticKind.Move) {
    return edit.event.title;
  }
  const event = events.find((candidate) => candidate.id === edit.change.eventId);
  return event?.title ?? calendarDefaults.eventTitle;
}

function useCalendarData(props: CalendarProps, setup: DataSetup) {
  const { timeZone, engine, overrides } = setup;
  const { events: inputs, resources } = props;
  const flat = useFlatEvents(props, timeZone, engine.rule?.parse);
  const { events: baseEvents, baseCalendars } = flat;
  const calendars = useMemo(() => shownCalendarsOf(flat.calendars, overrides), [flat.calendars, overrides]);
  const optimistic = useOptimisticChanges(inputs, (edit) => setup.refuse(refusedTitleOf(edit, baseEvents)));
  const known = useMemo(() => [...inputs, ...createdInputsOf(optimistic.shown)], [inputs, optimistic.shown]);
  const lookup = useMemo(() => createLookup(known, timeZone, props.calendars), [known, timeZone, props.calendars]);
  const { expand, columns, applyChange, constraints: extraConstraints = noConstraints } = engine;
  const constraints = useMemo(() => [lockedEventConstraint(known), ...extraConstraints], [known, extraConstraints]);
  const events = useMemo(
    () => eventsWithChanges(baseEvents, optimistic.shown, applyChange),
    [baseEvents, optimistic.shown, applyChange],
  );
  const data = { events, calendars, resources, constraints, expand, columns };
  return { data, lookup, baseCalendars, track: optimistic.track };
}

function useRangeChange(range: VisibleRange, onRangeChange: CalendarProps["onRangeChange"]) {
  const notify = useEffectEvent(() => onRangeChange?.(range));
  useEffect(() => {
    notify();
  }, [range.startStr, range.endStr, range.view, range.timeZone]);
}

function shownHoursOf(props: CalendarProps) {
  const hasShownHours = props.startTime !== undefined || props.endTime !== undefined;
  if (!hasShownHours) {
    return undefined;
  }
  return { start: props.startTime ?? calendarDefaults.dayStart, end: props.endTime ?? calendarDefaults.dayEnd };
}

function secondaryZoneOf(secondaryTimeZone: string | undefined, engine: RuntimeEngine): TimeGridOptions["secondaryZone"] {
  if (secondaryTimeZone === undefined || engine.secondaryZoneOf === undefined) {
    return engine.secondaryZone;
  }
  return engine.secondaryZoneOf(secondaryTimeZone);
}

function optionsOf(props: CalendarProps, settings: ViewSettings, editor: EventEditor, engine: RuntimeEngine): TimeGridOptions {
  const target = editor.state.isOpen ? editor.state.target : null;
  return {
    ...settings,
    secondaryZone: secondaryZoneOf(props.secondaryTimeZone, engine),
    shownHours: shownHoursOf(props),
    hourZoom: props.hourZoom,
    step: props.step,
    now: props.now === undefined ? undefined : toIsoString(props.now),
    draft: draftOf(target),
  };
}

function editorContextOf(props: CalendarProps, settings: ViewSettings, calendars: QuickEventContext["calendars"], lookup: EventLookup) {
  const list = props.eventFields;
  const fields = list === undefined ? undefined : { list, valuesOf: (eventId: string | null) => fieldValuesOf(list, lookup, eventId) };
  return { calendars, settings, fields, access: editorAccessOf(props, lookup) };
}

function slotHandlerOf(setup: ActionSetup): CalendarActions["onSlotCreate"] {
  const { onSelectSlot, onEventCreate } = setup.props;
  const canCreate = onEventCreate !== undefined;
  const isSelectable = onSelectSlot !== undefined || canCreate;
  if (!isSelectable) {
    return undefined;
  }
  return (slot: NewEventSlot, anchor: HTMLElement | null) => {
    onSelectSlot?.(slotOutput(slot, setup.lookup.timeZone, setup.lookup.calendarIds));
    if (canCreate) {
      setup.editor.open({ mode: QuickEventMode.Create, slot, anchor: anchor ?? setup.root.current });
    }
  };
}

function openHandlerOf(setup: ActionSetup): CalendarActions["onEventOpen"] {
  const { onEventClick, onEventChange, onEventDelete } = setup.props;
  const canEdit = onEventChange !== undefined || onEventDelete !== undefined;
  return (occurrence: EventOccurrence, opener?: HTMLElement | null) => {
    onEventClick?.(occurrenceOutput(occurrence, setup.lookup));
    if (canEdit) {
      const anchor = editorAnchorOf(setup.root.current, occurrence.key, opener);
      const shown = withBaseCalendar(occurrence, setup.lookup.calendarIds);
      setup.editor.open({ mode: QuickEventMode.Read, occurrence: shown, anchor });
    }
  };
}

function changeHandlerOf(setup: ActionSetup): CalendarActions["onEventChange"] {
  const { onEventChange } = setup.props;
  if (onEventChange === undefined) {
    return undefined;
  }
  return (change: EventChange) => {
    const event = setup.events.find((candidate) => candidate.id === change.eventId);
    if (event === undefined) {
      return;
    }
    const output = changeOutput(change, dataOfEvent(event, setup.lookup), setup.events);
    const saving = attempt(() => onEventChange(output));
    if (saving instanceof Promise) {
      setup.track({ kind: OptimisticKind.Move, change }, saving);
    }
  };
}

function editingHandlersOf(setup: ActionSetup): Pick<CalendarActions, "onEventDelete" | "onEventDuplicate" | "onUndo"> {
  const { onEventDelete, onEventDuplicate, onUndo } = setup.props;
  const remove = (occurrence: EventOccurrence, scope = ChangeScope.All) => deleteEvent(setup, occurrence, scope);
  const duplicate = (occurrence: EventOccurrence) => onEventDuplicate?.(occurrenceOutput(occurrence, setup.lookup));
  return {
    onEventDelete: onEventDelete === undefined ? undefined : remove,
    onEventDuplicate: onEventDuplicate === undefined ? undefined : duplicate,
    onUndo,
  };
}

function actionsOf(setup: ActionSetup): CalendarActions {
  return {
    onEventOpen: openHandlerOf(setup),
    onEventChange: changeHandlerOf(setup),
    onSlotCreate: slotHandlerOf(setup),
    ...editingHandlersOf(setup),
  };
}

export function useCalendarProps(props: CalendarProps, root: RefObject<HTMLElement | null>): CalendarBinding {
  const zone = useZoneSettings(props);
  const settings = useViewSettings(props, zone);
  const navigation = useCalendarNavigation(props, zone.timeZone);
  const { engine } = use(PluginRuntimeContext);
  const shown = useCalendarVisibility(props);
  const { announce } = useAnnouncer(settings);
  const refuse = (title: string) => announce({ kind: AnnouncementKind.SaveRefused, title });
  const dataSetup = { timeZone: zone.timeZone, engine, overrides: shown.overrides, refuse };
  const { data, lookup, baseCalendars, track } = useCalendarData({ ...props, calendars: shown.calendars }, dataSetup);
  const editor = useEventEditor();
  useRangeChange(visibleRangeOf(shownRangeOf(navigation.view, navigation.date, settings)), props.onRangeChange);
  const context = editorContextOf(props, settings, baseCalendars, lookup);
  const normalize = { timeZone: zone.timeZone, primaryCalendarId: primaryCalendarIdOf(props.calendars), parseRule: engine.rule?.parse };
  const editing = { props, lookup, context, track, refuse, normalize, formatRule: engine.rule?.format };
  const setup: ActionSetup = { ...editing, editor, root, events: data.events };
  const isLoading = props.loading === true;
  const view = {
    data,
    navigation,
    options: optionsOf(props, settings, editor, engine),
    status: isLoading ? loadingStatus : props.status,
    actions: actionsOf(setup),
  };
  return { view, editor: editorBindingOf(editor, setup, engine.repeat), renderDay: engine.renderDay, visibility: shown.visibility };
}
