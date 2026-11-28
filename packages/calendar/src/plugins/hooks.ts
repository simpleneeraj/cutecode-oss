import type { CalendarEventChange, VisibleRange } from "../calendar/props";
import { safeCall, safeCallAsync } from "./safe-call";
import type { ActivePlugin, ChangeVerdict } from "./types";

export const allowedChange: ChangeVerdict = { allow: true };

const hookLabels = {
  beforeChange: "hooks.beforeChange",
  afterChange: "hooks.afterChange",
  onRangeLoad: "hooks.onRangeLoad",
};

export async function runBeforeChange(active: ActivePlugin[], change: CalendarEventChange): Promise<ChangeVerdict> {
  for (const { plugin, context } of active) {
    const beforeChange = plugin.hooks.beforeChange;
    if (beforeChange === undefined) {
      continue;
    }
    const verdict = await safeCallAsync(
      plugin.manifest.id,
      hookLabels.beforeChange,
      () => beforeChange.call(plugin.hooks, change, context),
      allowedChange,
    );
    if (!verdict.allow) {
      return verdict;
    }
  }
  return allowedChange;
}

export function runAfterChange(active: ActivePlugin[], change: CalendarEventChange) {
  for (const { plugin, context } of active) {
    safeCall(plugin.manifest.id, hookLabels.afterChange, () => plugin.hooks.afterChange?.(change, context), undefined);
  }
}

export function runRangeLoad(active: ActivePlugin[], range: VisibleRange) {
  for (const { plugin, context } of active) {
    safeCall(plugin.manifest.id, hookLabels.onRangeLoad, () => plugin.hooks.onRangeLoad?.(range, context), undefined);
  }
}
