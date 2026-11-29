import { describe, expect, it, vi } from "vitest";

import type { CalendarEventChange, CalendarProps, VisibleRange } from "../calendar/props";
import { makeSettings } from "../testing";
import { ChangeScope, ChangeSource, ViewKind } from "../types";
import { PluginCapability } from "./capabilities";
import { definePlugin } from "./define-plugin";
import { createPluginSession, type SessionLatest } from "./session";
import { nextChurn, sessionChurnLimits, sessionKeyOf } from "./session-key";
import type { PluginHooks } from "./types";

const tagged = definePlugin((id: string, settings: Record<string, unknown> = {}) => ({
  manifest: { id, name: id, version: "1.0.0", apiVersion: 1, capabilities: [] },
  settings: { schema: { "~standard": { version: 1, vendor: "t", validate: () => ({ value: settings }) } }, defaults: settings },
}));

const withHooks = definePlugin((capabilities: PluginCapability[], hooks: PluginHooks) => ({
  manifest: { id: "acme.hooks", name: "Hooks", version: "1.0.0", apiVersion: 1, capabilities },
  hooks,
}));

const week: VisibleRange = {
  start: new Date("2026-11-23T00:00:00Z"),
  end: new Date("2026-11-30T00:00:00Z"),
  startStr: "2026-11-23T00:00:00Z",
  endStr: "2026-11-30T00:00:00Z",
  view: ViewKind.Week,
  timeZone: "UTC",
};

function latestOf(props: Partial<CalendarProps> = {}): SessionLatest {
  return { props: { events: [], ...props }, events: [], speak: () => undefined, toast: () => undefined };
}

function changeTo(start: string): CalendarEventChange {
  const event = { id: "standup", title: "Standup", start, end: start, allDay: false };
  return { event, previous: event, originalStart: start, scope: ChangeScope.All, source: ChangeSource.Drag };
}

describe("sessionKeyOf", () => {
  it("keys on ids and settings values, not on plugin objects", () => {
    const callback = () => undefined;
    const key = sessionKeyOf([tagged("a", { zone: "UTC", onPick: callback })], undefined);
    expect(sessionKeyOf([tagged("a", { onPick: callback, zone: "UTC" })], undefined)).toBe(key);
    expect(sessionKeyOf([tagged("a", { zone: "Asia/Kolkata", onPick: callback })], undefined)).not.toBe(key);
    expect(sessionKeyOf([tagged("a", { zone: "UTC", onPick: () => undefined })], undefined)).not.toBe(key);
    expect(sessionKeyOf([tagged("b", { zone: "UTC", onPick: callback })], undefined)).not.toBe(key);
  });
});

describe("nextChurn", () => {
  it("counts rebuilds that follow each other closely and resets after a pause", () => {
    const first = nextChurn(undefined, 0);
    const second = nextChurn(first, 10);
    expect([first.count, second.count]).toEqual([0, 1]);
    expect(nextChurn(second, 10 + sessionChurnLimits.window + 1).count).toBe(0);
  });
});

describe("createPluginSession", () => {
  it("replays the current range to plugins of a rebuilt session", () => {
    const load = vi.fn();
    const plugins = [withHooks([PluginCapability.EventsRead], { onRangeLoad: load })];
    const first = createPluginSession({ plugins, latest: latestOf(), settings: makeSettings(), previous: null });
    first.rangeChanged(week);
    const next = createPluginSession({ plugins, latest: latestOf(), settings: makeSettings(), previous: first });
    const heard = vi.fn();
    next.on("rangeChange", heard);
    const stop = next.start();
    expect(heard).toHaveBeenCalledWith(week);
    expect(load).toHaveBeenLastCalledWith(week, next.active[0]?.context);
    stop();
  });

  it("applies quick changes to one event in the order they were made", async () => {
    const applied: string[] = [];
    const slowFirst = vi.fn(async (change: CalendarEventChange) => {
      const isFirst = change.event.start === "10:00";
      await new Promise((resolve) => setTimeout(resolve, isFirst ? 20 : 0));
      return { allow: true };
    });
    const plugins = [withHooks([PluginCapability.EventsWrite], { beforeChange: slowFirst })];
    const onEventChange = (change: CalendarEventChange) => void applied.push(change.event.start);
    const session = createPluginSession({ plugins, latest: latestOf({ onEventChange }), settings: makeSettings(), previous: null });
    await Promise.all([session.change(changeTo("10:00")), session.change(changeTo("11:00"))]);
    expect(applied).toEqual(["10:00", "11:00"]);
  });

  it("hides the selected event from plugins without events.read", () => {
    const plugins = [withHooks([], {}), withHooks([PluginCapability.EventsRead], {})];
    const session = createPluginSession({ plugins, latest: latestOf(), settings: makeSettings(), previous: null });
    const [blind, reader] = session.active.map((active) => active.context);
    const blindHeard = vi.fn();
    const readerHeard = vi.fn();
    blind?.on("eventSelect", blindHeard);
    reader?.on("eventSelect", readerHeard);
    const event = { ...changeTo("10:00").event, calendarId: "work" };
    session.selectEvent(event);
    expect(blindHeard).not.toHaveBeenCalled();
    expect(blind?.selectedEvent).toBeNull();
    expect(readerHeard).toHaveBeenCalledWith(event);
    expect(reader?.selectedEvent).toBe(event);
  });
});
