import { lazy, type LazyExoticComponent } from "react";

import type { ContributionLoader, SlotComponent } from "./types";

export type LazySlot<Props> = LazyExoticComponent<SlotComponent<Props>>;

export function createLazyCache<Props>() {
  const cache = new WeakMap<ContributionLoader<Props>, LazySlot<Props>>();
  return (load: ContributionLoader<Props>): LazySlot<Props> => {
    const cached = cache.get(load);
    if (cached !== undefined) {
      return cached;
    }
    const created = lazy(load);
    cache.set(load, created);
    return created;
  };
}
