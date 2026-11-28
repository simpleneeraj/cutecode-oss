"use client";

import { useCallback, useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import useSWR, { SWRConfig } from "swr";

import type { VisibleRange } from "../calendar/props";
import { PluginHostBody, type PluginHostBodyProps } from "./plugin-host-body";
import type { PluginSession } from "./session";
import { feedSnapshotOf, fetchEntries, sourceFeedConfig, sourceKeyOf, type SourceEntry } from "./sources";

type SourcedHostProps = Omit<PluginHostBodyProps, "snapshot">;

type SessionEntries = { sessionKey: string; entries: SourceEntry[] };

type Inflight = Set<AbortController>;

const isolatedConfig = () => ({ provider: () => new Map(), ...sourceFeedConfig });

function useFeedFetcher(session: PluginSession) {
  const [inflight] = useState<Inflight>(() => new Set());
  const fetchRange = async (range: VisibleRange): Promise<SessionEntries | undefined> => {
    const controller = new AbortController();
    inflight.add(controller);
    const entries = await fetchEntries(session.bounds, range, controller.signal, session.notifyFailed).finally(() =>
      inflight.delete(controller),
    );
    return entries === undefined ? undefined : { sessionKey: session.key, entries };
  };
  return { inflight, fetchRange };
}

function useAbortOnUnmount(inflight: Inflight, refetch: () => unknown) {
  const wasAborted = useRef(false);
  useEffect(() => {
    const shouldRefetch = wasAborted.current;
    if (shouldRefetch) {
      wasAborted.current = false;
      refetch();
    }
    return () => {
      wasAborted.current = inflight.size > 0;
      inflight.forEach((controller) => controller.abort());
    };
  }, [inflight, refetch]);
}

function SourceFeed({ core, ...body }: SourcedHostProps) {
  const { session } = core;
  const subscribe = useCallback((listener: () => void) => session.on("rangeChange", listener), [session]);
  const range = useSyncExternalStore(subscribe, session.range, session.range);
  const { inflight, fetchRange } = useFeedFetcher(session);
  const key = range === null ? null : sourceKeyOf(session.key, range);
  const fetcher = range === null ? null : () => fetchRange(range);
  const { data, isLoading, mutate } = useSWR(key, fetcher, sourceFeedConfig);
  useAbortOnUnmount(inflight, mutate);
  const entries = data?.sessionKey === session.key ? data.entries : undefined;
  const snapshot = useMemo(() => feedSnapshotOf(entries, isLoading), [entries, isLoading]);
  return <PluginHostBody {...body} core={core} snapshot={snapshot} />;
}

function SourcedHost(props: SourcedHostProps) {
  return (
    <SWRConfig value={isolatedConfig}>
      <SourceFeed {...props} />
    </SWRConfig>
  );
}

export { SourcedHost };
