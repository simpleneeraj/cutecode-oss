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

export function isEveryFeedFailed(entries: SourceEntry[]): boolean {
  return entries.length > 0 && entries.every((entry) => entry.state === SourceState.Failed);
}

export function feedSnapshotOf(entries: SourceEntry[] | undefined, isLoading: boolean): SourceSnapshot {
  const snapshot = snapshotOf(entries ?? []);
  return isLoading ? { ...snapshot, state: SourceState.Loading } : snapshot;
}

function entryOf(bound: BoundSource, state: SourceState, events: CalendarEventInput[] = []): SourceEntry {
  return { pluginId: bound.pluginId, sourceId: bound.source.id, state, events };
}

async function entryOfBound(bound: BoundSource, range: VisibleRange, signal: AbortSignal): Promise<SourceEntry> {
  const { pluginId, source, context } = bound;
  try {
    const events = await safeCall<SourceResult | null>(pluginId, fetchLabel, () => source.fetch(range, { signal }, context), null);
    return events === null ? entryOf(bound, SourceState.Failed) : entryOf(bound, SourceState.Ready, sourceEvents(bound, events));
  } catch (error) {
    const isAborted = signal.aborted;
    if (!isAborted) {
      logPluginError(pluginId, fetchLabel, error);
    }
    return entryOf(bound, SourceState.Failed);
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
