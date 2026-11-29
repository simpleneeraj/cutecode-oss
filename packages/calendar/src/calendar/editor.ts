import {
  QuickEventMode,
  type QuickEventAccess,
  type QuickEventDraft,
  type QuickEventTarget,
} from "../parts/quick-event/target";
import type { RuleText } from "../plugins/types";
import { ChangeScope, type EventField, type EventMeta, type EventOccurrence, type Recurrence } from "../types";
import { baseCalendarIdOf, dataOfEvent, publicCalendarIdOf, slotOutput, type EventLookup } from "./lookup";
import type { CalendarIds } from "./normalize-event";
import { EventEditorMode, type CalendarProps, type EventEditorDraft, type NewCalendarEvent } from "./props";

export type EditorState = {
  isOpen: boolean;
  target: QuickEventTarget | null;
};

export const closedEditor: EditorState = { isOpen: false, target: null };

export function fieldDefaultsOf(fields: EventField[]): EventMeta {
  const entries = fields.map((field) => [field.name, field.defaultValue ?? ""]);
  return Object.fromEntries(entries);
}

export function fieldValuesOf(fields: EventField[], lookup: EventLookup, eventId: string | null): EventMeta {
  const defaults = fieldDefaultsOf(fields);
  if (eventId === null) {
    return defaults;
  }
  return { ...defaults, ...lookup.dataById.get(eventId)?.meta };
}

export function editorAccessOf(props: CalendarProps, lookup: EventLookup): QuickEventAccess {
  return {
    canDelete: props.onEventDelete !== undefined,
    canEdit: (occurrence) => props.onEventChange !== undefined && dataOfEvent(occurrence.event, lookup).editable !== false,
  };
}

export function editorModeOf(target: QuickEventTarget): EventEditorMode {
  return target.mode === QuickEventMode.Read ? EventEditorMode.Edit : EventEditorMode.Create;
}

export function editorDraftOf(target: QuickEventTarget, lookup: EventLookup, fields: EventField[]): EventEditorDraft {
  if (target.mode === QuickEventMode.Read) {
    return dataOfEvent(target.occurrence.event, lookup);
  }
  return { title: "", ...slotOutput(target.slot, lookup.timeZone, lookup.calendarIds), meta: fieldDefaultsOf(fields) };
}

export function withBaseCalendar(occurrence: EventOccurrence, calendarIds: CalendarIds): EventOccurrence {
  const calendarId = baseCalendarIdOf(calendarIds, occurrence.event.calendarId);
  return { ...occurrence, event: { ...occurrence.event, calendarId } };
}

export type RuleEditing = {
  format?: RuleText["format"];
  previousRecurrence?: Recurrence;
};

export function ruleOutput(
  recurrence: Recurrence | undefined,
  previous: EventEditorDraft["rrule"],
  editing: RuleEditing = {},
): EventEditorDraft["rrule"] {
  const isText = typeof previous === "string";
  const isUntouchedText = isText && recurrence === editing.previousRecurrence;
  if (isUntouchedText) {
    return previous;
  }
  if (recurrence === undefined) {
    return undefined;
  }
  if (!isText || editing.format === undefined) {
    return recurrence;
  }
  return editing.format(recurrence);
}

export function fromQuickDraft(
  draft: QuickEventDraft,
  base: EventEditorDraft,
  calendarIds: CalendarIds,
  rule?: RuleEditing,
): EventEditorDraft {
  const meta = draft.meta === undefined ? base.meta : { ...base.meta, ...draft.meta };
  return {
    ...base,
    title: draft.title,
    start: draft.start,
    end: draft.end,
    allDay: draft.allDay,
    calendarId: publicCalendarIdOf(calendarIds, draft.calendarId),
    location: draft.location,
    attendees: draft.attendees,
    rrule: ruleOutput(draft.recurrence, base.rrule, rule),
    meta,
  };
}

export function timedForScope(event: EventEditorDraft, base: EventEditorDraft, scope: ChangeScope): EventEditorDraft {
  const isSeriesWide = scope === ChangeScope.All && base.rrule !== undefined;
  if (!isSeriesWide) {
    return event;
  }
  return { ...event, start: base.start, end: base.end, allDay: base.allDay };
}

export function newEventOf(event: EventEditorDraft): NewCalendarEvent {
  const { title, start, end, allDay, calendarId, color, rrule, resourceId, location, description, attendees, status, editable, meta } =
    event;
  return { title, start, end, allDay, calendarId, color, rrule, resourceId, location, description, attendees, status, editable, meta };
}
