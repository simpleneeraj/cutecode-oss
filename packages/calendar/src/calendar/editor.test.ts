import { describe, expect, it } from "vitest";

import { QuickEventMode } from "../parts/quick-event/target";
import { makeOccurrence, testZones } from "../testing";
import { ChangeSource, EventFieldKind } from "../types";
import { editorAccessOf, editorDraftOf, fieldValuesOf, fromQuickDraft, newEventOf } from "./editor";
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
    const access = editorAccessOf({ events: locked }, lockedLookup);
    expect(access.canDelete).toBe(false);
    expect(access.canEdit(makeOccurrence({ id: "1" }))).toBe(true);
    expect(access.canEdit(makeOccurrence({ id: "2" }))).toBe(false);
    expect(editorAccessOf({ events: locked, onEventDelete: () => undefined }, lockedLookup).canDelete).toBe(true);
  });
});
