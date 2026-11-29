import { describe, expect, it, vi } from "vitest";

import type { CalendarEventInput, VisibleRange } from "../calendar/props";
import { createTestContext } from "../testing";
import { ViewKind } from "../types";
import { definePlugin } from "./define-plugin";
import {
  SourceState,
  feedSnapshotOf,
  fetchEntries,
  hasFailedFeed,
  snapshotOf,
  sourceFeedConfig,
  sourceKeyOf,
  sourceTimeouts,
  type BoundSource,
  type SourceEntry,
} from "./sources";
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

function boundOf(source: PluginSource): BoundSource {
  return { pluginId: plugin.manifest.id, source, context };
}

function entryOf(state: SourceState, events: CalendarEventInput[] = []): SourceEntry {
  return { pluginId: plugin.manifest.id, sourceId: "s", state, events };
}

function fetchAll(sources: PluginSource[], signal = new AbortController().signal) {
  const failed = vi.fn();
  return { failed, entries: fetchEntries(sources.map(boundOf), rangeOf(1), signal, failed) };
}

describe("fetchEntries", () => {
  it("settles sync and async sources as ready with prefixed ids", async () => {
    const { entries } = fetchAll([
      { id: "sync", fetch: () => [event] },
      { id: "async", fetch: async () => [event] },
    ]);
    const settled = (await entries) ?? [];
    expect(settled.map((entry) => entry.state)).toEqual([SourceState.Ready, SourceState.Ready]);
    expect(settled.flatMap((entry) => entry.events.map((item) => item.id))).toEqual(["acme.feed:sync:e1", "acme.feed:async:e1"]);
  });

  it("marks read only events as not editable and sets the calendar", async () => {
    const { entries } = fetchAll([{ id: "s", readOnly: true, calendar: "team", fetch: () => [event] }]);
    const [entry] = (await entries) ?? [];
    expect(entry?.events[0]).toMatchObject({ editable: false, calendarId: "team" });
  });

  it("fails one feed and keeps the others ready", async () => {
    const error = vi.spyOn(console, "error").mockImplementation(() => undefined);
    const { entries, failed } = fetchAll([
      { id: "rejects", fetch: () => Promise.reject(new Error("offline")) },
      {
        id: "throws",
        fetch: () => {
          throw new Error("broken");
        },
      },
      { id: "ok", fetch: () => [event] },
    ]);
    const settled = (await entries) ?? [];
    expect(settled.map((entry) => entry.state)).toEqual([SourceState.Failed, SourceState.Failed, SourceState.Ready]);
    expect(failed).toHaveBeenCalledTimes(2);
    expect(error).toHaveBeenCalledTimes(2);
    error.mockRestore();
  });

  it("resolves empty and reports nothing when aborted", async () => {
    const error = vi.spyOn(console, "error").mockImplementation(() => undefined);
    const controller = new AbortController();
    const reason = new DOMException("Aborted", "AbortError");
    const { entries, failed } = fetchAll(
      [
        {
          id: "s",
          fetch: (_range, request) =>
            new Promise<CalendarEventInput[]>((_resolve, reject) => {
              request.signal.addEventListener("abort", () => reject(request.signal.reason));
            }),
        },
      ],
      controller.signal,
    );
    controller.abort(reason);
    await expect(entries).resolves.toBeUndefined();
    expect(failed).not.toHaveBeenCalled();
    expect(error).not.toHaveBeenCalled();
    error.mockRestore();
  });
});

describe("source timeouts", () => {
  it("fails a source that never settles and keeps the others", async () => {
    vi.useFakeTimers();
    const error = vi.spyOn(console, "error").mockImplementation(() => undefined);
    const hanging: PluginSource = { id: "hangs", fetch: () => new Promise<CalendarEventInput[]>(() => undefined) };
    const { entries, failed } = fetchAll([hanging, { id: "ok", fetch: async () => [event] }]);
    await vi.advanceTimersByTimeAsync(sourceTimeouts.fetch);
    const settled = (await entries) ?? [];
    expect(settled.map((entry) => entry.state)).toEqual([SourceState.Failed, SourceState.Ready]);
    expect(failed).toHaveBeenCalledOnce();
    expect(error).toHaveBeenCalledOnce();
    error.mockRestore();
    vi.useRealTimers();
  });

  it("aborts the request signal when the timer wins", async () => {
    vi.useFakeTimers();
    const error = vi.spyOn(console, "error").mockImplementation(() => undefined);
    const signals: AbortSignal[] = [];
    const { entries } = fetchAll([
      {
        id: "hangs",
        fetch: (_range, request) => {
          signals.push(request.signal);
          return new Promise<CalendarEventInput[]>(() => undefined);
        },
      },
    ]);
    await vi.advanceTimersByTimeAsync(sourceTimeouts.fetch);
    await entries;
    expect(signals[0]?.aborted).toBe(true);
    error.mockRestore();
    vi.useRealTimers();
  });
});

describe("sourceKeyOf", () => {
  it("changes with the session and the range only", () => {
    const base = sourceKeyOf("a", rangeOf(1));
    expect(sourceKeyOf("a", rangeOf(1))).toEqual(base);
    expect(sourceKeyOf("a", { ...rangeOf(1), view: ViewKind.Day })).toEqual(base);
    expect(sourceKeyOf("b", rangeOf(1))).not.toEqual(base);
    expect(sourceKeyOf("a", { ...rangeOf(1), startStr: "2026-11-02T00:00:00.000Z" })).not.toEqual(base);
    expect(sourceKeyOf("a", { ...rangeOf(1), endStr: "2026-11-09T00:00:00.000Z" })).not.toEqual(base);
  });
});

describe("sourceFeedConfig", () => {
  it("keeps previous data, dedupes and never retries or refetches a settled range", () => {
    expect(sourceFeedConfig).toMatchObject({
      keepPreviousData: true,
      dedupingInterval: 2000,
      errorRetryCount: 0,
      shouldRetryOnError: false,
      revalidateIfStale: false,
      revalidateOnFocus: false,
      revalidateOnReconnect: false,
    });
  });
});

describe("snapshots", () => {
  it("puts loading over failed over ready", () => {
    const ready = entryOf(SourceState.Ready, [event]);
    const failed = entryOf(SourceState.Failed);
    expect(snapshotOf([ready, failed, entryOf(SourceState.Loading)]).state).toBe(SourceState.Loading);
    expect(snapshotOf([ready, failed]).state).toBe(SourceState.Failed);
    expect(snapshotOf([ready]).state).toBe(SourceState.Ready);
    expect(snapshotOf([]).state).toBe(SourceState.Idle);
  });

  it("keeps the previous events while the next range loads", () => {
    const snapshot = feedSnapshotOf([entryOf(SourceState.Ready, [event])], true);
    expect(snapshot.state).toBe(SourceState.Loading);
    expect(snapshot.events).toEqual([event]);
    expect(feedSnapshotOf(undefined, false).state).toBe(SourceState.Idle);
  });

  it("marks a range as failed when any feed failed so it is fetched again", () => {
    const failed = entryOf(SourceState.Failed);
    expect(hasFailedFeed([failed, entryOf(SourceState.Failed)])).toBe(true);
    expect(hasFailedFeed([failed, entryOf(SourceState.Ready, [event])])).toBe(true);
    expect(hasFailedFeed([entryOf(SourceState.Ready, [event])])).toBe(false);
    expect(hasFailedFeed([])).toBe(false);
  });
});
