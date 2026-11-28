import { use, useEffect, useEffectEvent, useMemo, useState, type RefObject } from "react";

import { resolveSettings } from "../locale";
import { occurrenceElement } from "../parts/quick-event/anchor";
import { isViewKind } from "../parts/calendar-toolbar/view-options";
import { draftOf } from "../parts/quick-event/session";
import { QuickEventMode, type NewEventSlot, type QuickEventContext } from "../parts/quick-event/target";
import { CalendarStatusKind, type CalendarStatus } from "../parts/state/status";
import type { CalendarActions, CalendarNavigation, CalendarViewProps, TimeGridOptions } from "../parts/time-grid/props";
import { PluginRuntimeContext, type RuntimeEngine } from "../plugins/runtime-context";
import { viewRange } from "../range";
import {
  ChangeScope,
  ViewKind,
  type CalendarEvent,
  type DropConstraint,
  type EventChange,
  type EventOccurrence,
  type ViewSettings,
} from "../types";
import { editorAccessOf, fieldValuesOf, withBaseCalendar } from "./editor";
import { visibleRangeOf } from "./get-visible-range";
import { changeOutput, createLookup, dataOfEvent, occurrenceOutput, slotOutput, type EventLookup } from "./lookup";
import {
  baseCalendarsOf,
  lockedEventConstraint,
  normalizeCalendars,
  normalizeEvent,
  primaryCalendarIdOf,
  toIsoString,
  toPlainDate,
} from "./normalize-event";
import { dropChange, eventsWithChanges, pendingChange, settleChange, shownChanges, type OptimisticChange } from "./optimistic-changes";
import type { CalendarEventInput, CalendarProps, DateInput, VisibleRange } from "./props";
import { systemSettings, todayIn, weekdayOfIndex, type SystemSettings } from "./settings";
import { useControllableState } from "./use-controllable-state";
import { deleteEvent, editorBindingOf, useEventEditor, type EditorBinding, type EditorSetup, type EventEditor } from "./use-event-editor";

export type CalendarBinding = { view: CalendarViewProps; editor: EditorBinding; renderDay: RuntimeEngine["renderDay"] };

type TrackChange = (change: EventChange, saving: Promise<unknown>) => void;

type ActionSetup = EditorSetup & {
  editor: EventEditor;
  root: RefObject<HTMLElement | null>;
  events: CalendarEvent[];
  track: TrackChange;
};

const calendarDefaults = {
  views: [ViewKind.Day, ViewKind.Week, ViewKind.Month, ViewKind.Agenda],
  view: ViewKind.Week,
  dayStart: "00:00",
  dayEnd: "24:00",
};

const noConstraints: DropConstraint[] = [];

const loadingStatus: CalendarStatus = { kind: CalendarStatusKind.Loading };

function plainDateOrUndefined(value: DateInput | undefined, timeZone: string) {
  return value === undefined ? undefined : toPlainDate(value, timeZone);
}

function useZoneSettings(props: CalendarProps): SystemSettings {
  const [system] = useState(systemSettings);
  return { locale: props.locale ?? system.locale, timeZone: props.timeZone ?? system.timeZone };
}

function useViewSettings(props: CalendarProps, zone: SystemSettings): ViewSettings {
  const { locale, timeZone } = zone;
  const { weekStartsOn, hourCycle, businessHours } = props;
  return useMemo(
    () => resolveSettings({ locale, timeZone, weekStartsOn: weekdayOfIndex(weekStartsOn), hourCycle, workingHours: businessHours }),
    [locale, timeZone, weekStartsOn, hourCycle, businessHours],
  );
}

function useCalendarNavigation(props: CalendarProps, timeZone: string): CalendarNavigation {
  const [date, setDate] = useControllableState({
    value: plainDateOrUndefined(props.date, timeZone),
    defaultValue: () => plainDateOrUndefined(props.defaultDate, timeZone) ?? todayIn(timeZone),
    onChange: props.onDateChange,
  });
  const [view, setView] = useControllableState({
    value: props.view,
    defaultValue: props.defaultView ?? calendarDefaults.view,
    onChange: props.onViewChange,
  });
  const builtInView = isViewKind(view) ? view : calendarDefaults.view;
  const views = props.views?.filter(isViewKind) ?? calendarDefaults.views;
  return { date, onDateChange: setDate, view: builtInView, onViewChange: setView, views };
}

function useOptimisticChanges(inputs: CalendarEventInput[]) {
  const [changes, setChanges] = useState<OptimisticChange[]>([]);
  const shown = useMemo(() => shownChanges(changes, inputs), [changes, inputs]);
  const track: TrackChange = (change, saving) => {
    const added = pendingChange(crypto.randomUUID(), change, inputs, Date.now());
    setChanges((current) => [...shownChanges(current, inputs), added]);
    saving.then(
      () => setChanges((current) => settleChange(current, added.id)),
      () => setChanges((current) => dropChange(current, added.id)),
    );
  };
  return { shown, track };
}

function useCalendarData(props: CalendarProps, timeZone: string, engine: RuntimeEngine) {
  const { events: inputs, calendars: calendarInputs, resources } = props;
  const baseCalendars = useMemo(() => baseCalendarsOf(calendarInputs), [calendarInputs]);
  const calendars = useMemo(() => normalizeCalendars(baseCalendars, inputs), [baseCalendars, inputs]);
  const baseEvents = useMemo(() => {
    const primaryCalendarId = primaryCalendarIdOf(calendarInputs);
    return inputs.map((input) => normalizeEvent(input, timeZone, primaryCalendarId));
  }, [inputs, calendarInputs, timeZone]);
  const lookup = useMemo(() => createLookup(inputs, timeZone), [inputs, timeZone]);
  const { expand, columns, applyChange, constraints: extraConstraints = noConstraints } = engine;
  const constraints = useMemo(() => [lockedEventConstraint(inputs), ...extraConstraints], [inputs, extraConstraints]);
  const optimistic = useOptimisticChanges(inputs);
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

function optionsOf(props: CalendarProps, settings: ViewSettings, editor: EventEditor, engine: RuntimeEngine): TimeGridOptions {
  const target = editor.state.isOpen ? editor.state.target : null;
  return {
    ...settings,
    secondaryZone: engine.secondaryZone,
    shownHours: shownHoursOf(props),
    hourZoom: props.hourZoom,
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
    onSelectSlot?.(slotOutput(slot, setup.lookup.timeZone));
    if (canCreate) {
      setup.editor.open({ mode: QuickEventMode.Create, slot, anchor });
    }
  };
}

function openHandlerOf(setup: ActionSetup): CalendarActions["onEventOpen"] {
  const { onEventClick, onEventChange, onEventDelete } = setup.props;
  const canEdit = onEventChange !== undefined || onEventDelete !== undefined;
  return (occurrence: EventOccurrence) => {
    onEventClick?.(occurrenceOutput(occurrence, setup.lookup));
    if (canEdit) {
      const anchor = occurrenceElement(setup.root.current, occurrence.key);
      setup.editor.open({ mode: QuickEventMode.Read, occurrence: withBaseCalendar(occurrence), anchor });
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
    const saving = onEventChange(changeOutput(change, dataOfEvent(event, setup.lookup)));
    const isSaving = saving instanceof Promise;
    if (isSaving) {
      setup.track(change, saving);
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
  const { data, lookup, baseCalendars, track } = useCalendarData(props, zone.timeZone, engine);
  const editor = useEventEditor();
  useRangeChange(visibleRangeOf(viewRange(navigation.view, navigation.date, settings)), props.onRangeChange);
  const context = editorContextOf(props, settings, baseCalendars, lookup);
  const setup: ActionSetup = { props, lookup, context, editor, root, events: data.events, track };
  const isLoading = props.loading === true;
  const view = {
    data,
    navigation,
    options: optionsOf(props, settings, editor, engine),
    status: isLoading ? loadingStatus : props.status,
    actions: actionsOf(setup),
  };
  return { view, editor: editorBindingOf(editor, setup, engine.repeat), renderDay: engine.renderDay };
}
