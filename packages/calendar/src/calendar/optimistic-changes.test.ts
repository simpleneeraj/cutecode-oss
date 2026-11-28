import { describe, expect, it } from "vitest";

import { testZones } from "../testing";
import { ChangeScope, ChangeSource, type EventChange } from "../types";
import { normalizeEvent } from "./normalize-event";
import { dropChange, eventsWithChanges, pendingChange, settleChange, shownChanges } from "./optimistic-changes";

const inputs = [{ id: "1", title: "Standup", start: "2026-11-23T09:00", end: "2026-11-23T09:15" }];
const events = inputs.map((input) => normalizeEvent(input, testZones.losAngeles, "default"));
const change: EventChange = {
  eventId: "1",
  originalStart: "2026-11-23T09:00",
  start: "2026-11-23T10:00:00-08:00",
  end: "2026-11-23T10:15:00-08:00",
  allDay: false,
  scope: ChangeScope.All,
  source: ChangeSource.Drag,
};
const pending = [pendingChange("a", change, inputs, 0)];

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

  it("keeps a pending change across new events", () => {
    expect(shownChanges(pending, [...inputs])).toHaveLength(1);
  });

  it("uses a plugged-in change applier", () => {
    const applied = eventsWithChanges(events, pending, (shown) => shown.map((event) => ({ ...event, title: "Moved" })));
    expect(applied[0]?.title).toBe("Moved");
  });

  it("drops a change a plugin denied", () => {
    const denied = dropChange(pending, "a");
    expect(denied).toEqual([]);
  });
});
