import ICAL from "ical.js";

import type { CalendarEventInput, VisibleRange } from "../../calendar/props";
import { plainDateOf } from "../../time/plain-date";
import { milliseconds, minutes } from "../../time/units";
import { isTimeZone, startOfDay, toInstant } from "../../time/zone";

type IcalEvent = InstanceType<typeof ICAL.Event>;

type IcalTime = InstanceType<typeof ICAL.Time>;

type EventZones = {
  start: string;
  end: string;
};

export const icsLimits = {
  occurrences: 500,
};

function zoneParameterOf(event: IcalEvent, name: string): string | undefined {
  const zone = event.component.getFirstProperty(name)?.getParameter("tzid");
  return typeof zone === "string" && isTimeZone(zone) ? zone : undefined;
}

function zonesOf(event: IcalEvent, timeZone: string): EventZones {
  const start = zoneParameterOf(event, "dtstart") ?? timeZone;
  const hasEnd = event.component.hasProperty("dtend");
  return { start, end: hasEnd ? (zoneParameterOf(event, "dtend") ?? timeZone) : start };
}

function instantOf(time: IcalTime, timeZone: string): number {
  const date = plainDateOf(time.year, time.month, time.day);
  if (time.isDate) {
    return startOfDay(date, timeZone);
  }
  const isFloating = time.zone === ICAL.Timezone.localTimezone;
  if (!isFloating) {
    return time.toJSDate().getTime();
  }
  const minute = time.hour * minutes.hour + time.minute;
  return toInstant({ date, minute }, timeZone) + time.second * milliseconds.second;
}

function dateInput(time: IcalTime, timeZone: string): Date | string {
  return time.isDate ? time.toString() : new Date(instantOf(time, timeZone));
}

function overlaps(start: number, end: number, range: VisibleRange): boolean {
  return end > range.start.getTime() && start < range.end.getTime();
}

function textOrUndefined(text: string | null | undefined): string | undefined {
  return text === null || text === undefined || text === "" ? undefined : text;
}

type Occurrence = {
  item: IcalEvent;
  start: IcalTime;
  end: IcalTime;
  id: string;
};

function inputOf({ item, start, end, id }: Occurrence, range: VisibleRange): CalendarEventInput | null {
  const zones = zonesOf(item, range.timeZone);
  const isShown = overlaps(instantOf(start, zones.start), instantOf(end, zones.end), range);
  if (!isShown) {
    return null;
  }
  return {
    id,
    title: item.summary,
    start: dateInput(start, zones.start),
    end: dateInput(end, zones.end),
    allDay: start.isDate,
    location: textOrUndefined(item.location),
    description: textOrUndefined(item.description),
  };
}

function movedInto(event: IcalEvent, walked: Set<IcalEvent>): Occurrence[] {
  return Object.values(event.exceptions)
    .filter((exception) => !walked.has(exception))
    .map((exception) => ({
      item: exception,
      start: exception.startDate,
      end: exception.endDate,
      id: `${event.uid}@${exception.recurrenceId.toString()}`,
    }));
}

function recurringInputs(event: IcalEvent, range: VisibleRange): CalendarEventInput[] {
  const iterator = event.iterator();
  const seriesZone = zonesOf(event, range.timeZone).start;
  const inputs: CalendarEventInput[] = [];
  const walked = new Set<IcalEvent>();
  let next = iterator.next();
  while (next && inputs.length < icsLimits.occurrences && instantOf(next, seriesZone) < range.end.getTime()) {
    const details = event.getOccurrenceDetails(next);
    walked.add(details.item);
    const input = inputOf({ item: details.item, start: details.startDate, end: details.endDate, id: `${event.uid}@${next.toString()}` }, range);
    const isShown = input !== null;
    if (isShown) {
      inputs.push(input);
    }
    next = iterator.next();
  }
  const moved = movedInto(event, walked).flatMap((occurrence) => inputOf(occurrence, range) ?? []);
  return [...inputs, ...moved].slice(0, icsLimits.occurrences);
}

function relatedEvents(root: InstanceType<typeof ICAL.Component>): IcalEvent[] {
  const events = root.getAllSubcomponents("vevent").map((component) => new ICAL.Event(component));
  const masters = events.filter((event) => !event.isRecurrenceException());
  for (const exception of events.filter((event) => event.isRecurrenceException())) {
    masters.find((master) => master.uid === exception.uid)?.relateException(exception);
  }
  return masters;
}

export function parseIcs(text: string, range: VisibleRange): CalendarEventInput[] {
  const root = new ICAL.Component(ICAL.parse(text));
  for (const zone of root.getAllSubcomponents("vtimezone")) {
    ICAL.TimezoneService.register(zone);
  }
  return relatedEvents(root).flatMap((event) => {
    if (event.isRecurring()) {
      return recurringInputs(event, range);
    }
    const single = { item: event, start: event.startDate, end: event.endDate, id: event.uid };
    return inputOf(single, range) ?? [];
  });
}
