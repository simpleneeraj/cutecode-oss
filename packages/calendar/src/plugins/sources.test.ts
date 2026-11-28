import { describe, expect, it, vi } from "vitest";

import type { CalendarEventInput, VisibleRange } from "../calendar/props";
import { createTestContext } from "../testing";
import { ViewKind } from "../types";
import { definePlugin } from "./define-plugin";
import { SourceState, createSourceStore, sourceCache, type BoundSource } from "./sources";
import type { PluginSource } from "./types";

const plugin = definePlugin(() => ({
  manifest: { id: "acme.feed", name: "Feed", version: "1.0.0", apiVersion: 1, capabilities: [] },
}))();

const context = createTestContext(plugin).context;

function rangeOf(day: number): VisibleRange {
  const start = new Date(Date.UTC(2026, 10, day));
  const end = new Date(Date.UTC(2026, 10, day + 7));
  return { start, end, startStr: start.toISOString(), endStr: end.toISOString(), view: ViewKind.Week, timeZone: "UTC" };
}

const event: CalendarEventInput = { id: "e1", title: "Feed event", start: "2026-11-23T09:00", end: "2026-11-23T10:00" };

function storeOf(source: PluginSource) {
  const bound: BoundSource = { pluginId: plugin.manifest.id, source, context };
  const failed = vi.fn();
  return { store: createSourceStore([bound], failed), failed };
}

const flush = () => new Promise((resolve) => setTimeout(resolve, 0));

describe("createSourceStore", () => {
  it("settles a sync source without a loading state", () => {
    const { store } = storeOf({ id: "s", fetch: () => [event] });
    store.load(rangeOf(1));
    expect(store.getSnapshot().state).toBe(SourceState.Ready);
    expect(store.getSnapshot().events[0]?.id).toBe("acme.feed:s:e1");
  });

  it("goes from loading to ready for async sources", async () => {
    const { store } = storeOf({ id: "s", fetch: async () => [event] });
    store.load(rangeOf(1));
    expect(store.getSnapshot().state).toBe(SourceState.Loading);
    await flush();
    expect(store.getSnapshot().state).toBe(SourceState.Ready);
  });

  it("aborts the previous range", async () => {
    const signals: AbortSignal[] = [];
    const { store } = storeOf({
      id: "s",
      fetch: async (_range, request) => {
        signals.push(request.signal);
        return [event];
      },
    });
    store.load(rangeOf(1));
    store.load(rangeOf(8));
    expect(signals[0]?.aborted).toBe(true);
    await flush();
    expect(store.getSnapshot().events).toHaveLength(1);
  });

  it("caches the last ranges", () => {
    const fetch = vi.fn(() => [event]);
    const { store } = storeOf({ id: "s", fetch });
    store.load(rangeOf(1));
    store.load(rangeOf(8));
    store.load(rangeOf(1));
    expect(fetch).toHaveBeenCalledTimes(2);
    [8, 15, 22, 29].forEach((day) => store.load(rangeOf(day)));
    store.load(rangeOf(1));
    expect(fetch).toHaveBeenCalledTimes(2 + 3 + 1);
    expect(sourceCache.ranges).toBe(3);
  });

  it("marks read only events as not editable and sets the calendar", () => {
    const { store } = storeOf({ id: "s", readOnly: true, calendar: "team", fetch: () => [event] });
    store.load(rangeOf(1));
    expect(store.getSnapshot().events[0]).toMatchObject({ editable: false, calendarId: "team" });
  });

  it("reports a failed source and keeps going", async () => {
    const error = vi.spyOn(console, "error").mockImplementation(() => undefined);
    const { store, failed } = storeOf({ id: "s", fetch: () => Promise.reject(new Error("offline")) });
    store.load(rangeOf(1));
    await flush();
    expect(store.getSnapshot().state).toBe(SourceState.Failed);
    expect(failed).toHaveBeenCalledOnce();
    error.mockRestore();
  });

  it("does not retry a failed range", async () => {
    const error = vi.spyOn(console, "error").mockImplementation(() => undefined);
    const { store, failed } = storeOf({ id: "s", fetch: () => Promise.reject(new Error("offline")) });
    store.load(rangeOf(1));
    await flush();
    store.load(rangeOf(8));
    await flush();
    store.load(rangeOf(1));
    await flush();
    expect(failed).toHaveBeenCalledTimes(2);
    error.mockRestore();
  });

  it("keeps a newer fetch when an aborted one settles", async () => {
    const error = vi.spyOn(console, "error").mockImplementation(() => undefined);
    const fetch = vi.fn(
      (_range: VisibleRange, request: { signal: AbortSignal }) =>
        new Promise<CalendarEventInput[]>((resolve, reject) => {
          request.signal.addEventListener("abort", () => reject(new DOMException("Aborted", "AbortError")));
          setTimeout(() => resolve([event]), 0);
        }),
    );
    const { store } = storeOf({ id: "s", fetch });
    store.load(rangeOf(1));
    store.load(rangeOf(8));
    store.load(rangeOf(1));
    await flush();
    await flush();
    expect(store.getSnapshot().state).toBe(SourceState.Ready);
    expect(store.getSnapshot().events).toHaveLength(1);
    expect(error).not.toHaveBeenCalled();
    error.mockRestore();
  });
});
