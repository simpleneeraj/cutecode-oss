import type { ComponentType } from "react";

import type { HourZoom } from "../parts/time-grid/props";
import type { PluginAllowlist } from "../plugins/capabilities";
import type { CalendarPlugin } from "../plugins/types";
import type { ViewKey } from "../plugins/view-key";
import type { CalendarStatus } from "../parts/state/status";
import type {
  Attendee,
  CalendarTone,
  ChangeScope,
  ChangeSource,
  ClockRange,
  ClockTime,
  EventField,
  EventMeta,
  EventStatus,
  HourCycle,
  PlainDate,
  Recurrence,
  Resource,
} from "../types";

export type TemporalLike = {
  toString: () => string;
};

export type DateInput = Date | string | TemporalLike;

export type CalendarEventInput = {
  id: string;
  title: string;
  start: DateInput;
  end: DateInput;
  allDay?: boolean;
  calendarId?: string;
  color?: CalendarTone;
  rrule?: Recurrence | string;
  resourceId?: string;
  location?: string;
  description?: string;
  attendees?: Attendee[];
  status?: EventStatus;
  editable?: boolean;
  meta?: EventMeta;
};

export type CalendarEventData = Omit<CalendarEventInput, "start" | "end" | "allDay"> & {
  start: string;
  end: string;
  allDay: boolean;
};

export type CalendarInput = {
  id: string;
  name: string;
  color?: CalendarTone;
  readOnly?: boolean;
  visible?: boolean;
};

export type CalendarEventOccurrence = {
  event: CalendarEventData;
  start: string;
  end: string;
};

export type CalendarEventDelete = CalendarEventOccurrence & {
  scope: ChangeScope;
};

export type CalendarEventChange = {
  event: CalendarEventData;
  previous: CalendarEventData;
  originalStart: string;
  scope: ChangeScope;
  source: ChangeSource;
};

export type CalendarSlot = {
  start: string;
  end: string;
  allDay: boolean;
  calendarId?: string;
  resourceId?: string;
};

export type NewCalendarEvent = Omit<CalendarEventData, "id">;

export type EventEditorDraft = NewCalendarEvent & {
  id?: string;
};

export enum EventEditorMode {
  Create = "create",
  Edit = "edit",
}

export type EventEditorProps = {
  open: boolean;
  mode: EventEditorMode;
  event: EventEditorDraft;
  anchor: HTMLElement | null;
  onSave: (event: EventEditorDraft) => void;
  onCancel: () => void;
  onDelete?: () => void;
};

export type VisibleRange = {
  start: Date;
  end: Date;
  startStr: string;
  endStr: string;
  view: ViewKey;
  timeZone: string;
};

export type CalendarProps<View extends ViewKey = ViewKey> = {
  events: CalendarEventInput[];
  calendars?: CalendarInput[];
  onCalendarsChange?: (calendars: CalendarInput[]) => void;
  sidebar?: boolean;
  resources?: Resource[];
  date?: DateInput;
  defaultDate?: DateInput;
  onDateChange?: (date: PlainDate) => void;
  view?: View;
  defaultView?: View;
  onViewChange?(view: NoInfer<View>): void;
  views?: View[];
  onRangeChange?: (range: VisibleRange) => void;
  onEventClick?: (occurrence: CalendarEventOccurrence) => void;
  onSelectSlot?: (slot: CalendarSlot) => void;
  onEventChange?: (change: CalendarEventChange) => unknown;
  onEventCreate?: (event: NewCalendarEvent) => unknown;
  eventEditor?: ComponentType<EventEditorProps>;
  eventFields?: EventField[];
  onEventDelete?: (deletion: CalendarEventDelete) => void;
  onEventDuplicate?: (occurrence: CalendarEventOccurrence) => void;
  onUndo?: () => boolean;
  startTime?: ClockTime;
  endTime?: ClockTime;
  businessHours?: ClockRange;
  hourZoom?: HourZoom;
  step?: number;
  locale?: string;
  timeZone?: string;
  secondaryTimeZone?: string;
  weekStartsOn?: number;
  hourCycle?: HourCycle;
  now?: DateInput;
  loading?: boolean;
  status?: CalendarStatus;
  plugins?: CalendarPlugin[];
  pluginCapabilities?: PluginAllowlist;
};
