import type { PluginContext } from "@cutecode/calendar/plugins";
import type { Instant } from "@cutecode/calendar/types";

const openedAt = new WeakMap<PluginContext, Instant>();

const listeners = new Set<() => void>();

export function subscribeOpen(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function openedAtOf(context: PluginContext): Instant | null {
  return openedAt.get(context) ?? null;
}

export function setOpen(context: PluginContext, isOpen: boolean) {
  if (isOpen) {
    openedAt.set(context, Date.now());
  } else {
    openedAt.delete(context);
  }
  listeners.forEach((listener) => listener());
}
