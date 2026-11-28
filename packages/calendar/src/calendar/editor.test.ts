import { describe, expect, it } from "vitest";

import { QuickEventMode } from "../parts/quick-event/target";
import { makeOccurrence, testZones } from "../testing";
import { Attendance, ChangeSource, EventFieldKind, EventStatus, Frequency } from "../types";
import { editorAccessOf, editorDraftOf, fieldValuesOf, fromQuickDraft, newEventOf, ruleOutput } from "./editor";
import { createLookup } from "./lookup";

const fields = [{ name: "room", label: "Room", kind: EventFieldKind.Text, defaultValue: "Any" }];
const inputs = [{ id: "1", title: "Lunch", start: "2026-11-23T12:00", end: "2026-11-23T13:00", meta: { room: "Cafe" } }];
const lookup = createLookup(inputs, testZones.losAngeles);
const slot = { start: Date.UTC(2026, 10, 23, 18), end: Date.UTC(2026, 10, 23, 19), allDay: false, calendarId: "default" };

describe("event editor", () => {
  it("seeds field values from defaults and the event meta", () => {
    expect(fieldValuesOf(fields, lookup, null)).toEqual({ room: "Any" });
    expect(fieldValuesOf(fields, lookup, "1")).toEqual({ room: "Cafe" });
  });

  it("drafts a new event from a slot without the default calendar", () => {
    const draft = editorDraftOf({ mode: QuickEventMode.Create, slot, anchor: null }, lookup, fields);
    expect(draft).toMatchObject({ title: "", start: "2026-11-23T10:00:00-08:00", calendarId: undefined, meta: { room: "Any" } });
  });

  it("returns form values with meta and no id for a create", () => {
    const base = editorDraftOf({ mode: QuickEventMode.Create, slot, anchor: null }, lookup, fields);
    const quickDraft = {
      calendarId: "default",
      title: "Sync",
      start: base.start,
      end: base.end,
      allDay: false,
      timeZone: testZones.losAngeles,
      source: ChangeSource.Form,
      meta: { room: "4B" },
    };
    const created = newEventOf(fromQuickDraft(quickDraft, base));
    expect(created).toMatchObject({ title: "Sync", meta: { room: "4B" }, calendarId: undefined });
    expect("id" in created).toBe(false);
  });

  it("offers delete only with a handler and edit only for editable events", () => {
    const locked = [...inputs, { id: "2", title: "Focus", start: "2026-11-23T14:00", end: "2026-11-23T15:00", editable: false }];
    const lockedLookup = createLookup(locked, testZones.losAngeles);
    const access = editorAccessOf({ events: locked, onEventChange: () => undefined }, lockedLookup);
    expect(access.canDelete).toBe(false);
    expect(access.canEdit(makeOccurrence({ id: "1" }))).toBe(true);
    expect(access.canEdit(makeOccurrence({ id: "2" }))).toBe(false);
    expect(editorAccessOf({ events: locked, onEventDelete: () => undefined }, lockedLookup).canDelete).toBe(true);
  });

  it("hides edit without onEventChange", () => {
    const access = editorAccessOf({ events: inputs }, lookup);
    expect(access.canEdit(makeOccurrence({ id: "1" }))).toBe(false);
  });

  it("returns a text rule as text when the source was text", () => {
    const daily = { frequency: Frequency.Daily, interval: 1 };
    const format = () => "FREQ=DAILY";
    const weekly = { frequency: Frequency.Weekly, interval: 1 };
    expect(ruleOutput(daily, "FREQ=WEEKLY", { format })).toBe("FREQ=DAILY");
    expect(ruleOutput(daily, undefined, { format })).toBe(daily);
    expect(ruleOutput(daily, "FREQ=WEEKLY")).toBe(daily);
    expect(ruleOutput(undefined, "FREQ=WEEKLY", { format, previousRecurrence: weekly })).toBeUndefined();
  });

  it("keeps a text rule the editor could not read", () => {
    const base = { id: "1", title: "Lunch", start: "2026-11-23T12:00", end: "2026-11-23T13:00", allDay: false, rrule: "FREQ=DAILY;BYHOUR=9" };
    const quickDraft = { title: "Brunch", start: base.start, end: base.end, allDay: false, timeZone: testZones.losAngeles, source: ChangeSource.Form };
    expect(fromQuickDraft(quickDraft, base).rrule).toBe("FREQ=DAILY;BYHOUR=9");
  });

  it("carries attendees and status into created and edited events", () => {
    const attendees = [{ id: "ana", name: "Ana", attendance: Attendance.Pending }];
    const base = { title: "", start: "2026-11-23T12:00", end: "2026-11-23T13:00", allDay: false, status: EventStatus.Tentative };
    const quickDraft = { title: "Sync", start: base.start, end: base.end, allDay: false, timeZone: testZones.losAngeles, source: ChangeSource.Form, attendees };
    const created = newEventOf(fromQuickDraft(quickDraft, base));
    expect(created).toMatchObject({ attendees, status: EventStatus.Tentative });
  });
});
