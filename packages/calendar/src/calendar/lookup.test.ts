import { describe, expect, it } from "vitest";

import { makeEvent, testZones } from "../testing";
import { ChangeScope, ChangeSource, Frequency, type EventChange } from "../types";
import { changeOutput, createLookup, dataOfEvent } from "./lookup";

const series = makeEvent({
  id: "standup",
  title: "Standup",
  start: "2026-11-16T09:30:00-08:00",
  end: "2026-11-16T09:45:00-08:00",
  recurrence: { frequency: Frequency.Daily, interval: 1 },
});
const lookup = createLookup(
  [
    {
      id: "standup",
      title: "Standup",
      start: series.start,
      end: series.end,
      rrule: { frequency: Frequency.Daily, interval: 1 },
    },
  ],
  testZones.losAngeles,
);
const dragged: EventChange = {
  eventId: "standup",
  originalStart: "2026-11-18T09:30:00-08:00",
  start: "2026-11-18T10:30:00-08:00",
  end: "2026-11-18T10:45:00-08:00",
  allDay: false,
  scope: ChangeScope.All,
  source: ChangeSource.Drag,
};

describe("changeOutput", () => {
  it("reports the shifted series times for a drag with scope All", () => {
    const output = changeOutput(dragged, dataOfEvent(series, lookup), [series]);
    expect(output.event).toMatchObject({ start: "2026-11-16T10:30:00-08:00", end: "2026-11-16T10:45:00-08:00" });
  });

  it("reports the occurrence times for This and Following", () => {
    for (const scope of [ChangeScope.This, ChangeScope.Following]) {
      const output = changeOutput({ ...dragged, scope }, dataOfEvent(series, lookup), [series]);
      expect(output.event).toMatchObject({ start: dragged.start, end: dragged.end });
    }
  });
});
