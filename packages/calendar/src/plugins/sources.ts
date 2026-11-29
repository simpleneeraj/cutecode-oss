import type { CalendarEventInput, VisibleRange } from "../calendar/props";
import { milliseconds } from "../time/units";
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

export type SourceKey = readonly [prefix: string, sessionKey: string, start: string, end: string];

type SourceResult = CalendarEventInput[] | Promise<CalendarEventInput[]>;

const fetchLabel = "source.fetch";

const sourceKeyPrefix = "cutecode.sources";

export const sourceFeedConfig = {
  keepPreviousData: true,
  dedupingInterval: 2000,
  errorRetryCount: 0,
  shouldRetryOnError: false,
  revalidateOnFocus: false,
  revalidateOnReconnect: false,
  revalidateIfStale: false,
};

export const sourceTimeouts = {
  fetch: 20 * milliseconds.second,
};

const sourceCopy = {
  timedOut: (limit: number) => `The source did not answer within ${limit / milliseconds.second} seconds.`,
};

export const idleSnapshot: SourceSnapshot = { state: SourceState.Idle, entries: [], events: [] };

export function sourceKeyOf(sessionKey: string, range: VisibleRange): SourceKey {
  return [sourceKeyPrefix, sessionKey, range.startStr, range.endStr];
}

function eventOfSource(bound: BoundSource, event: CalendarEventInput): CalendarEventInput {
  const { readOnly, calendar } = bound.source;
  const id = `${bound.pluginId}:${bound.source.id}:${event.id}`;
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

export function hasFailedFeed(entries: SourceEntry[]): boolean {
  return entries.some((entry) => entry.state === SourceState.Failed);
}

export function feedSnapshotOf(entries: SourceEntry[] | undefined, isLoading: boolean): SourceSnapshot {
  const snapshot = snapshotOf(entries ?? []);
  return isLoading ? { ...snapshot, state: SourceState.Loading } : snapshot;
}

function entryOf(bound: BoundSource, state: SourceState, events: CalendarEventInput[] = []): SourceEntry {
  return { pluginId: bound.pluginId, sourceId: bound.source.id, state, events };
}

function timedSignal(signal: AbortSignal) {
  const timer = new AbortController();
  const limit = sourceTimeouts.fetch;
  const timeout = setTimeout(() => timer.abort(new Error(sourceCopy.timedOut(limit))), limit);
  return { signal: AbortSignal.any([signal, timer.signal]), clear: () => clearTimeout(timeout) };
}

function settledBefore<Value>(work: Value | Promise<Value>, signal: AbortSignal): Promise<Value> {
  return new Promise((resolve, reject) => {
    const abort = () => reject(signal.reason);
    signal.addEventListener("abort", abort, { once: true });
    Promise.resolve(work).then(resolve, reject);
  });
}

async function entryOfBound(bound: BoundSource, range: VisibleRange, signal: AbortSignal): Promise<SourceEntry> {
  const { pluginId, source, context } = bound;
  const timed = timedSignal(signal);
  const request = { signal: timed.signal };
  try {
    const fetched = safeCall<SourceResult | null>(pluginId, fetchLabel, () => source.fetch(range, request, context), null);
    const events = await settledBefore(fetched, timed.signal);
    return events === null ? entryOf(bound, SourceState.Failed) : entryOf(bound, SourceState.Ready, sourceEvents(bound, events));
  } catch (error) {
    const isAborted = signal.aborted;
    if (!isAborted) {
      logPluginError(pluginId, fetchLabel, error);
    }
    return entryOf(bound, SourceState.Failed);
  } finally {
    timed.clear();
  }
}

export async function fetchEntries(
  bounds: BoundSource[],
  range: VisibleRange,
  signal: AbortSignal,
  onFailed: (entry: SourceEntry) => void,
): Promise<SourceEntry[] | undefined> {
  const entries = await Promise.all(bounds.map((bound) => entryOfBound(bound, range, signal)));
  const isAborted = signal.aborted;
  if (isAborted) {
    return undefined;
  }
  entries.filter((entry) => entry.state === SourceState.Failed).forEach(onFailed);
  return entries;
}
