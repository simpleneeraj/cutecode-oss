import type { CalendarEventInput, VisibleRange } from "../calendar/props";
import { logPluginError, safeCall } from "./safe-call";
import type { PluginContext, PluginId, PluginSource } from "./types";

export enum SourceState {
  Idle = "idle",
  Loading = "loading",
  Ready = "ready",
  Failed = "failed",
}

export type BoundSource = {
  pluginId: PluginId;
  source: PluginSource;
  context: PluginContext;
};

export type SourceEntry = {
  pluginId: PluginId;
  sourceId: string;
  state: SourceState;
  events: CalendarEventInput[];
};

export type SourceSnapshot = {
  state: SourceState;
  entries: SourceEntry[];
  events: CalendarEventInput[];
};

export type SourceStore = {
  load: (range: VisibleRange) => void;
  subscribe: (listener: () => void) => () => void;
  getSnapshot: () => SourceSnapshot;
  dispose: () => void;
};

type SourceResult = CalendarEventInput[] | Promise<CalendarEventInput[]>;

export const sourceCache = {
  ranges: 3,
};

const fetchLabel = "source.fetch";

export const idleSnapshot: SourceSnapshot = { state: SourceState.Idle, entries: [], events: [] };

function rangeKeyOf(range: VisibleRange): string {
  return `${range.startStr}|${range.endStr}`;
}

function sourceKeyOf(bound: BoundSource): string {
  return `${bound.pluginId}:${bound.source.id}`;
}

function eventOfSource(bound: BoundSource, event: CalendarEventInput): CalendarEventInput {
  const { readOnly, calendar } = bound.source;
  const id = `${sourceKeyOf(bound)}:${event.id}`;
  const calendarId = calendar ?? event.calendarId;
  return readOnly === true ? { ...event, id, calendarId, editable: false } : { ...event, id, calendarId };
}

export function sourceEvents(bound: BoundSource, events: CalendarEventInput[]): CalendarEventInput[] {
  return events.map((event) => eventOfSource(bound, event));
}

function overallState(entries: SourceEntry[]): SourceState {
  const states = new Set(entries.map((entry) => entry.state));
  if (states.has(SourceState.Loading)) {
    return SourceState.Loading;
  }
  if (states.has(SourceState.Failed)) {
    return SourceState.Failed;
  }
  return entries.length > 0 ? SourceState.Ready : SourceState.Idle;
}

export function snapshotOf(entries: SourceEntry[]): SourceSnapshot {
  return { state: overallState(entries), entries, events: entries.flatMap((entry) => entry.events) };
}

function entryOf(bound: BoundSource, state: SourceState, events: CalendarEventInput[] = []): SourceEntry {
  return { pluginId: bound.pluginId, sourceId: bound.source.id, state, events };
}

type RangeEntries = Map<string, SourceEntry>;

type FetchTarget = {
  entries: RangeEntries;
  signal: AbortSignal;
  onFailed: (entry: SourceEntry) => void;
  publish: () => void;
};

function touchedRange(cache: Map<string, RangeEntries>, key: string): RangeEntries {
  const entries = cache.get(key) ?? new Map<string, SourceEntry>();
  cache.delete(key);
  cache.set(key, entries);
  const oldest = cache.keys().next().value;
  if (cache.size > sourceCache.ranges && oldest !== undefined) {
    cache.delete(oldest);
  }
  return entries;
}

function settle(bound: BoundSource, target: FetchTarget, events: CalendarEventInput[] | null) {
  const isFailed = events === null;
  const entry = isFailed ? entryOf(bound, SourceState.Failed) : entryOf(bound, SourceState.Ready, sourceEvents(bound, events));
  target.entries.set(sourceKeyOf(bound), entry);
  if (isFailed) {
    target.onFailed(entry);
  }
}

function fetchSource(bound: BoundSource, range: VisibleRange, target: FetchTarget) {
  const { pluginId, source, context } = bound;
  const { entries, signal } = target;
  const result = safeCall<SourceResult | null>(pluginId, fetchLabel, () => source.fetch(range, { signal }, context), null);
  if (!(result instanceof Promise)) {
    settle(bound, target, result);
    return;
  }
  const key = sourceKeyOf(bound);
  const loading = entryOf(bound, SourceState.Loading);
  entries.set(key, loading);
  const finish = (events: CalendarEventInput[] | null) => {
    if (signal.aborted) {
      const isOwned = entries.get(key) === loading;
      if (isOwned) {
        entries.delete(key);
      }
      return;
    }
    settle(bound, target, events);
    target.publish();
  };
  result.then(finish, (error: unknown) => {
    if (!signal.aborted) {
      logPluginError(pluginId, fetchLabel, error);
    }
    finish(null);
  });
}

function isUnsettled(entry: SourceEntry | undefined): boolean {
  return entry === undefined || entry.state === SourceState.Loading;
}

export function createSourceStore(bounds: BoundSource[], onFailed: (entry: SourceEntry) => void): SourceStore {
  const cache = new Map<string, RangeEntries>();
  const listeners = new Set<() => void>();
  let currentKey: string | null = null;
  let controller: AbortController | null = null;
  let snapshot = idleSnapshot;

  const publish = () => {
    const entries = currentKey === null ? [] : [...(cache.get(currentKey)?.values() ?? [])];
    snapshot = snapshotOf(entries);
    listeners.forEach((listener) => listener());
  };

  const load = (range: VisibleRange) => {
    const key = rangeKeyOf(range);
    const isCurrent = key === currentKey && controller !== null && !controller.signal.aborted;
    if (isCurrent) {
      return;
    }
    controller?.abort();
    const next = new AbortController();
    controller = next;
    currentKey = key;
    const target = { entries: touchedRange(cache, key), signal: next.signal, onFailed, publish };
    const missing = bounds.filter((bound) => isUnsettled(target.entries.get(sourceKeyOf(bound))));
    missing.forEach((bound) => fetchSource(bound, range, target));
    publish();
  };

  return {
    load,
    subscribe: (listener) => {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
    getSnapshot: () => snapshot,
    dispose: () => controller?.abort(),
  };
}
