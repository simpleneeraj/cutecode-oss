import { describe, expect, it } from "vitest";

import {
  draftOf,
  editedEventValues,
  occurrenceTiming,
  quickEventErrors,
  quickEventLimits,
  quickEventSchema,
} from "../parts/quick-event/schema";
import { instantAt, makeEvent, makeSettings } from "../testing";
import { ChangeScope, Frequency, OccurrenceKind, type EventOccurrence } from "../types";
import { fromQuickDraft, timedForScope } from "./editor";
import { createLookup } from "./lookup";

const settings = makeSettings();
const series = makeEvent({
  id: "standup",
  title: "Standup",
  start: "2026-11-16T09:30:00-08:00",
  end: "2026-11-16T09:45:00-08:00",
  recurrence: { frequency: Frequency.Daily, interval: 1 },
});
const occurrence: EventOccurrence = {
  kind: OccurrenceKind.Timed,
  key: "standup:2026-11-18T09:30:00-08:00",
  event: series,
  originalStart: "2026-11-18T09:30:00-08:00",
  start: instantAt("2026-11-18", "09:30"),
  end: instantAt("2026-11-18", "09:45"),
};
const base = {
  id: "standup",
  title: "Standup",
  start: series.start,
  end: series.end,
  allDay: false,
  rrule: "FREQ=DAILY",
};
const lookup = createLookup([base], settings.timeZone);

function savedTimes(scope: ChangeScope) {
  const draft = draftOf(
    { ...editedEventValues(occurrence), title: "Sync" },
    occurrenceTiming(occurrence, settings),
    occurrence,
  );
  const saved = timedForScope(fromQuickDraft(draft, base, lookup.calendarIds), base, scope);
  return { start: saved.start, end: saved.end };
}

describe("saving a repeating event from the form", () => {
  it("reports the occurrence times for This and Following", () => {
    const times = { start: "2026-11-18T09:30:00-08:00", end: "2026-11-18T09:45:00-08:00" };
    expect(savedTimes(ChangeScope.This)).toEqual(times);
    expect(savedTimes(ChangeScope.Following)).toEqual(times);
  });

  it("reports the series times for All", () => {
    expect(savedTimes(ChangeScope.All)).toEqual({ start: series.start, end: series.end });
  });
});

describe("title limit", () => {
  it("accepts the limit and names it in the error", () => {
    const fields = { calendarId: "work", place: "", invitees: [], meta: {} };
    const atLimit = quickEventSchema["~standard"].validate({ ...fields, title: "a".repeat(quickEventLimits.title) });
    expect(atLimit.issues).toBeUndefined();
    expect(quickEventErrors.titleTooLong).toBe(`Keep the title to ${quickEventLimits.title} characters or fewer`);
  });
});
