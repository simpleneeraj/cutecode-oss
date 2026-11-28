import { describe, expect, it } from "vitest";
import { makeCalendar, makeEvent, makeSettings } from "../../../testing";
import { EventStatus, Weekday } from "../../../types";
import { DensityLevel, densityOf, weekGlance } from "./model";

function at(id: string, date: string, hour: string, status = EventStatus.Confirmed) {
  return makeEvent({ id, status, start: `${date}T${hour}:00:00-08:00`, end: `${date}T${hour}:30:00-08:00` });
}

const busyDay = ["08", "09", "10", "11", "13"].map((hour) => at(`busy-${hour}`, "2026-11-17", hour));
const events = [...busyDay, at("one", "2026-11-19", "09"), at("gone", "2026-11-19", "11", EventStatus.Cancelled)];
const data = { events, calendars: [makeCalendar()] };

describe("weekGlance", () => {
  it("counts planned events per day of the week", () => {
    const glance = weekGlance(data, "2026-11-18", makeSettings());
    expect(glance.days.map((day) => day.date)).toEqual([
      "2026-11-15",
      "2026-11-16",
      "2026-11-17",
      "2026-11-18",
      "2026-11-19",
      "2026-11-20",
      "2026-11-21",
    ]);
    expect(glance.days.map((day) => day.count)).toEqual([0, 0, 5, 0, 1, 0, 0]);
    expect(glance.total).toBe(6);
    expect(glance.range).toMatch(/^Nov 15\s–\s21$/);
  });

  it("marks today and past days and follows the week start", () => {
    const glance = weekGlance(data, "2026-11-18", makeSettings({ weekStartsOn: Weekday.Monday }));
    expect(glance.days[0]?.date).toBe("2026-11-16");
    expect(glance.days.find((day) => day.today)?.date).toBe("2026-11-18");
    expect(glance.days.filter((day) => day.past).map((day) => day.date)).toEqual(["2026-11-16", "2026-11-17"]);
  });
});

describe("densityOf", () => {
  it("steps from none to high", () => {
    expect([0, 1, 2, 3, 4, 5, 9].map(densityOf)).toEqual([
      DensityLevel.None,
      DensityLevel.Low,
      DensityLevel.Low,
      DensityLevel.Medium,
      DensityLevel.Medium,
      DensityLevel.High,
      DensityLevel.High,
    ]);
  });
});
