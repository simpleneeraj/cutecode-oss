import { describe, expect, it } from "vitest";

import { VisibilityChangeKind, shownCalendarsOf, visibilityChangeOf, withOverride, withoutListed } from "./visibility";
import type { CalendarInput } from "./props";

const inputs: CalendarInput[] = [
  { id: "work", name: "Work" },
  { id: "home", name: "Home", visible: false },
];

const noOverrides = new Map<string, boolean>();

describe("visibilityChangeOf", () => {
  it("keeps an uncontrolled toggle as a local override", () => {
    const change = visibilityChangeOf({ inputs, calendarId: "work", visible: false, isControlled: false });
    expect(change).toEqual({ kind: VisibilityChangeKind.Override, calendarId: "work", visible: false });
  });

  it("hands a controlled toggle to the parent with only that flag flipped", () => {
    const change = visibilityChangeOf({ inputs, calendarId: "home", visible: true, isControlled: true });
    expect(change).toEqual({
      kind: VisibilityChangeKind.Notify,
      calendars: [
        { id: "work", name: "Work" },
        { id: "home", name: "Home", visible: true },
      ],
    });
  });

  it("keeps a calendar the parent does not list as a local override even when controlled", () => {
    const change = visibilityChangeOf({ inputs, calendarId: "holidays", visible: false, isControlled: true });
    expect(change).toEqual({ kind: VisibilityChangeKind.Override, calendarId: "holidays", visible: false });
  });

  it("overrides when no calendars are passed", () => {
    const change = visibilityChangeOf({ inputs: undefined, calendarId: "default", visible: false, isControlled: true });
    expect(change.kind).toBe(VisibilityChangeKind.Override);
  });
});

describe("shownCalendarsOf", () => {
  it("returns the inputs untouched without overrides", () => {
    expect(shownCalendarsOf(inputs, noOverrides)).toEqual(inputs);
  });

  it("applies an override on top of the input flag", () => {
    const shown = shownCalendarsOf(inputs, withOverride(noOverrides, "home", true));
    expect(shown.map((calendar) => calendar.visible)).toEqual([undefined, true]);
  });

  it("can hide every calendar", () => {
    const overrides = withOverride(withOverride(noOverrides, "work", false), "home", false);
    expect(shownCalendarsOf(inputs, overrides).every((calendar) => calendar.visible === false)).toBe(true);
  });

  it("still applies a later calendars prop to ids nobody toggled", () => {
    const overrides = withOverride(noOverrides, "work", false);
    const later: CalendarInput[] = [
      { id: "work", name: "Work", visible: true },
      { id: "home", name: "Home", visible: true },
    ];
    expect(shownCalendarsOf(later, overrides).map((calendar) => calendar.visible)).toEqual([false, true]);
  });

  it("applies an override to a calendar the parent does not list", () => {
    const plugin = [{ id: "holidays", name: "Holidays", visible: true }];
    expect(shownCalendarsOf(plugin, withOverride(noOverrides, "holidays", false))[0]?.visible).toBe(false);
  });
});

describe("withoutListed", () => {
  it("lets the parent's list win once it lists a calendar that was toggled locally", () => {
    const overrides = withOverride(noOverrides, "holidays", false);
    const listed: CalendarInput[] = [...inputs, { id: "holidays", name: "Holidays", visible: true }];
    const change = visibilityChangeOf({ inputs: listed, calendarId: "holidays", visible: true, isControlled: true });
    expect(change.kind).toBe(VisibilityChangeKind.Notify);
    expect(shownCalendarsOf(listed, withoutListed(overrides, listed))[2]?.visible).toBe(true);
  });

  it("keeps overrides for calendars the parent does not list", () => {
    const overrides = withOverride(noOverrides, "holidays", false);
    expect(withoutListed(overrides, inputs).get("holidays")).toBe(false);
  });
});
