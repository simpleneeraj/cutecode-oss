import { describe, expect, it } from "vitest";

import { testZones } from "../testing";
import { ChangeScope, ChangeSource, type EventChange } from "../types";
import { normalizeEvent } from "./normalize-event";
import { OptimisticKind, createdInputsOf, dropChange, eventsWithChanges, pendingChange, settleChange, shownChanges } from "./optimistic-changes";

const inputs = [{ id: "1", title: "Standup", start: "2026-11-23T09:00", end: "2026-11-23T09:15" }];
const normalize = { timeZone: testZones.losAngeles, primaryCalendarId: "default" };
const events = inputs.map((input) => normalizeEvent(input, normalize));
const change: EventChange = {
  eventId: "1",
  originalStart: "2026-11-23T09:00",
  start: "2026-11-23T10:00:00-08:00",
  end: "2026-11-23T10:15:00-08:00",
  allDay: false,
  scope: ChangeScope.All,
  source: ChangeSource.Drag,
};
const pending = [pendingChange("a", { kind: OptimisticKind.Move, change }, inputs, 0)];

describe("optimistic changes", () => {
  it("shows a pending change right away", () => {
    expect(eventsWithChanges(events, shownChanges(pending, inputs))[0]?.start).toBe(change.start);
  });

  it("reverts when the save rejects", () => {
    const reverted = shownChanges(dropChange(pending, "a"), inputs);
    expect(eventsWithChanges(events, reverted)).toBe(events);
  });

  it("keeps a saved change until new events arrive", () => {
    const saved = settleChange(pending, "a");
    expect(shownChanges(saved, inputs)).toHaveLength(1);
    expect(shownChanges(saved, [...inputs])).toHaveLength(0);
  });

  it("keeps a pending change across unrelated new events", () => {
    expect(shownChanges(pending, [...inputs])).toHaveLength(1);
  });

  it("drops a pending change once the parent rewrites that event", () => {
    const moved = inputs.map((input) => ({ ...input, start: "2026-11-23T10:00", end: "2026-11-23T10:15" }));
    expect(shownChanges(pending, moved)).toEqual([]);
  });

  it("uses a plugged-in change applier", () => {
    const applied = eventsWithChanges(events, pending, (shown) => shown.map((event) => ({ ...event, title: "Moved" })));
    expect(applied[0]?.title).toBe("Moved");
  });

  it("drops a change a plugin denied", () => {
    const denied = dropChange(pending, "a");
    expect(denied).toEqual([]);
  });

  it("replaces the edited event by id", () => {
    const edited = normalizeEvent({ id: "1", title: "Retro", start: "2026-11-23T09:00", end: "2026-11-23T09:15" }, normalize);
    const edits = [pendingChange("b", { kind: OptimisticKind.Edit, event: edited }, inputs, 0)];
    expect(eventsWithChanges(events, edits).map((event) => event.title)).toEqual(["Retro"]);
  });

  it("appends a created event and drops it once saved events arrive", () => {
    const input = { id: "tmp", title: "Lunch", start: "2026-11-23T12:00", end: "2026-11-23T13:00", editable: false };
    const created = normalizeEvent(input, normalize);
    const creates = [pendingChange("c", { kind: OptimisticKind.Create, event: created, input }, inputs, 0)];
    expect(eventsWithChanges(events, creates).map((event) => event.id)).toEqual(["1", "tmp"]);
    expect(shownChanges(settleChange(creates, "c"), [...inputs, { ...input, id: "saved" }])).toEqual([]);
    expect(eventsWithChanges(events, dropChange(creates, "c"))).toBe(events);
    expect(createdInputsOf(creates)).toEqual([input]);
  });

  it("keeps a pending create until the parent adds an event", () => {
    const input = { id: "tmp", title: "Lunch", start: "2026-11-23T12:00", end: "2026-11-23T13:00" };
    const creates = [pendingChange("c", { kind: OptimisticKind.Create, event: normalizeEvent(input, normalize), input }, inputs, 0)];
    expect(shownChanges(creates, inputs)).toHaveLength(1);
    expect(shownChanges(creates, [...inputs])).toHaveLength(1);
    expect(shownChanges(creates, [...inputs, { ...input, id: "saved" }])).toEqual([]);
  });

  it("drops a settled create the parent never added", () => {
    const input = { id: "tmp", title: "Lunch", start: "2026-11-23T12:00", end: "2026-11-23T13:00" };
    const creates = [pendingChange("c", { kind: OptimisticKind.Create, event: normalizeEvent(input, normalize), input }, inputs, 0)];
    expect(shownChanges(settleChange(creates, "c"), inputs)).toEqual([]);
  });
});
