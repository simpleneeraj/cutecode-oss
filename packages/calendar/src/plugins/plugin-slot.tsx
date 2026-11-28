"use client";

import { Fragment, Suspense, type ReactNode } from "react";

import { ContributionBoundary } from "./contribution-boundary";
import type { LazySlot } from "./lazy-contribution";

export type SlotEntry<Props extends object> = {
  key: string;
  pluginId: string;
  label: string;
  Component: LazySlot<Props>;
  props: Props;
};

type PluginSlotProps<Props extends object> = {
  entries: SlotEntry<Props>[];
  fallback: ReactNode;
};

function PluginSlot<Props extends object>({ entries, fallback }: PluginSlotProps<Props>) {
  return (
    <Fragment>
      {entries.map((entry) => (
        <ContributionBoundary key={entry.key} label={entry.label} pluginId={entry.pluginId}>
          <Suspense fallback={fallback}>
            <entry.Component {...entry.props} />
          </Suspense>
        </ContributionBoundary>
      ))}
    </Fragment>
  );
}

export { PluginSlot };
