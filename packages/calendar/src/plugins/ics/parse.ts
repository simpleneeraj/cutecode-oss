import ICAL from "ical.js";

import type { CalendarEventInput, VisibleRange } from "../../calendar/props";

type IcalEvent = InstanceType<typeof ICAL.Event>;

type IcalTime = InstanceType<typeof ICAL.Time>;

export const icsLimits = {
  occurrences: 500,
};

function dateInput(time: IcalTime): Date | string {
  return time.isDate ? time.toString() : time.toJSDate();
}

function overlaps(start: IcalTime, end: IcalTime, range: VisibleRange): boolean {
  return end.toJSDate() > range.start && start.toJSDate() < range.end;
}

function textOrUndefined(text: string | null | undefined): string | undefined {
  return text === null || text === undefined || text === "" ? undefined : text;
}

function eventInput(event: IcalEvent, start: IcalTime, end: IcalTime, id: string): CalendarEventInput {
  return {
    id,
    title: event.summary,
    start: dateInput(start),
    end: dateInput(end),
    allDay: start.isDate,
    location: textOrUndefined(event.location),
    description: textOrUndefined(event.description),
  };
}

function recurringInputs(event: IcalEvent, range: VisibleRange): CalendarEventInput[] {
  const iterator = event.iterator();
  const inputs: CalendarEventInput[] = [];
  let next = iterator.next();
  while (next && inputs.length < icsLimits.occurrences && next.toJSDate() < range.end) {
    const details = event.getOccurrenceDetails(next);
    if (overlaps(details.startDate, details.endDate, range)) {
      inputs.push(eventInput(details.item, details.startDate, details.endDate, `${event.uid}@${next.toString()}`));
    }
    next = iterator.next();
  }
  return inputs;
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
    const isShown = overlaps(event.startDate, event.endDate, range);
    return isShown ? [eventInput(event, event.startDate, event.endDate, event.uid)] : [];
  });
}
