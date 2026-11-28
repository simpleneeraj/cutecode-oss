import { describe, expect, it } from "vitest";
import { occurrenceOf } from "../../../event";
import { instantAt, makeEvent, makeSettings } from "../../../testing";
import { CountdownPhase, countdownOf, shortDuration } from "./model";

const settings = makeSettings();
const allDay = occurrenceOf(makeEvent({ id: "trip", allDay: true, start: "2026-11-18", end: "2026-11-19" }));
const crit = occurrenceOf(makeEvent({ id: "crit" }));

describe("countdownOf", () => {
  it("fills over the last hour before the next timed event", () => {
    const countdown = countdownOf([allDay, crit], instantAt("2026-11-18", "09:45"), settings);
    expect(countdown.phase).toBe(CountdownPhase.Upcoming);
    expect(countdown.progress).toBeCloseTo(0.75);
    expect(countdown).toMatchObject({ remaining: "15m", occurrence: { event: { id: "crit" } } });
  });

  it("stays empty more than an hour out", () => {
    const countdown = countdownOf([crit], instantAt("2026-11-18", "07:00"), settings);
    expect(countdown.progress).toBe(0);
    expect(countdown).toMatchObject({ remaining: "3h" });
  });

  it("tracks an event in progress", () => {
    const countdown = countdownOf([crit], instantAt("2026-11-18", "10:15"), settings);
    expect(countdown.phase).toBe(CountdownPhase.Ongoing);
    expect(countdown.progress).toBeCloseTo(0.25);
    expect(countdown).toMatchObject({ remaining: "45m" });
  });

  it("is clear with only all-day events left", () => {
    expect(countdownOf([allDay], instantAt("2026-11-18", "10:15"), settings)).toEqual({
      phase: CountdownPhase.Clear,
      progress: 0,
    });
  });
});

describe("shortDuration", () => {
  it("uses the locale's narrow units", () => {
    expect(shortDuration(20 * 60_000, "en-US")).toBe("20m");
    expect(shortDuration(90 * 60_000, "en-US")).toBe("2h");
    expect(shortDuration(10_000, "en-US")).toBe("1m");
  });
});
