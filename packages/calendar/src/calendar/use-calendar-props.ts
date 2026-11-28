import { use, useEffect, useEffectEvent, useMemo, useState, type RefObject } from "react";

import { resolveSettings } from "../locale";
import { occurrenceElement } from "../parts/quick-event/anchor";
import { isViewKind } from "../parts/calendar-toolbar/view-options";
import { draftOf } from "../parts/quick-event/session";
import { QuickEventMode, type NewEventSlot, type QuickEventContext } from "../parts/quick-event/target";
import { CalendarStatusKind, type CalendarStatus } from "../parts/state/status";
import type { CalendarActions, CalendarNavigation, CalendarViewProps, TimeGridOptions } from "../parts/time-grid/props";
import { useFlatEvents } from "../family/flat/use-flat-events";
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
import { lockedEventConstraint, plainDateOrUndefined, primaryCalendarIdOf, toIsoString } from "./normalize-event";
import {
  OptimisticKind,
  createdInputsOf,
  dropChange,
  eventsWithChanges,
  pendingChange,
  settleChange,
  shownChanges,
  type OptimisticChange,
} from "./optimistic-changes";
import type { CalendarEventInput, CalendarProps, VisibleRange } from "./props";
import { todayIn, useZoneSettings, weekdayOfIndex, type SystemSettings } from "./settings";
import { useControllableState } from "./use-controllable-state";
import {
  deleteEvent,
  editorBindingOf,
  useEventEditor,
  type EditorBinding,
  type EditorSetup,
  type EventEditor,
  type TrackChange,
} from "./use-event-editor";

export type CalendarBinding = { view: CalendarViewProps; editor: EditorBinding; renderDay: RuntimeEngine["renderDay"] };

type ActionSetup = EditorSetup & {
  editor: EventEditor;
  root: RefObject<HTMLElement | null>;
  events: CalendarEvent[];
};

const calendarDefaults = {
  views: [ViewKind.Day, ViewKind.Week, ViewKind.Month, ViewKind.Agenda],
  view: ViewKind.Week,
  dayStart: "00:00",
  dayEnd: "24:00",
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
  const track: TrackChange = (edit, saving) => {
    const added = pendingChange(crypto.randomUUID(), edit, inputs, Date.now());
    setChanges((current) => [...shownChanges(current, inputs), added]);
    saving.then(
      () => setChanges((current) => settleChange(current, added.id)),
      () => setChanges((current) => dropChange(current, added.id)),
    );
  };
  return { shown, track };
}

function useCalendarData(props: CalendarProps, timeZone: string, engine: RuntimeEngine) {
  const { events: inputs, resources } = props;
  const { events: baseEvents, calendars, baseCalendars } = useFlatEvents(props, timeZone, engine.rule?.parse);
  const optimistic = useOptimisticChanges(inputs);
  const known = useMemo(() => [...inputs, ...createdInputsOf(optimistic.shown)], [inputs, optimistic.shown]);
  const lookup = useMemo(() => createLookup(known, timeZone), [known, timeZone]);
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
  const { data, lookup, baseCalendars, track } = useCalendarData(props, zone.timeZone, engine);
  const editor = useEventEditor();
  useRangeChange(visibleRangeOf(viewRange(navigation.view, navigation.date, settings)), props.onRangeChange);
  const context = editorContextOf(props, settings, baseCalendars, lookup);
  const normalize = { timeZone: zone.timeZone, primaryCalendarId: primaryCalendarIdOf(props.calendars), parseRule: engine.rule?.parse };
  const editing = { props, lookup, context, track, normalize, formatRule: engine.rule?.format };
  const setup: ActionSetup = { ...editing, editor, root, events: data.events };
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
