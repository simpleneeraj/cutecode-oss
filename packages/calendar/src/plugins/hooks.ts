import type { CalendarEventChange, VisibleRange } from "../calendar/props";
import { PluginCapability } from "./capabilities";
import { safeCall, safeCallAsync } from "./safe-call";
import type { ActivePlugin, ChangeVerdict } from "./types";

export const allowedChange: ChangeVerdict = { allow: true };

const hookLabels = {
  beforeChange: "hooks.beforeChange",
  afterChange: "hooks.afterChange",
  onRangeLoad: "hooks.onRangeLoad",
};

function grantedTo(active: ActivePlugin[], capability: PluginCapability): ActivePlugin[] {
  return active.filter(({ capabilities }) => capabilities.has(capability));
}

export function hasChangeHooks(active: ActivePlugin[]): boolean {
  const writers = grantedTo(active, PluginCapability.EventsWrite).some(({ plugin }) => plugin.hooks.beforeChange !== undefined);
  const readers = grantedTo(active, PluginCapability.EventsRead).some(({ plugin }) => plugin.hooks.afterChange !== undefined);
  return writers || readers;
}

export async function runBeforeChange(active: ActivePlugin[], change: CalendarEventChange): Promise<ChangeVerdict> {
  for (const { plugin, context } of grantedTo(active, PluginCapability.EventsWrite)) {
    const beforeChange = plugin.hooks.beforeChange;
    if (beforeChange === undefined) {
      continue;
    }
    const verdict = await safeCallAsync<ChangeVerdict | undefined>(
      plugin.manifest.id,
      hookLabels.beforeChange,
      () => beforeChange.call(plugin.hooks, change, context),
      allowedChange,
    );
    const isDenied = verdict?.allow === false;
    if (isDenied) {
      return verdict;
    }
  }
  return allowedChange;
}

export function runAfterChange(active: ActivePlugin[], change: CalendarEventChange) {
  for (const { plugin, context } of grantedTo(active, PluginCapability.EventsRead)) {
    safeCall(plugin.manifest.id, hookLabels.afterChange, () => plugin.hooks.afterChange?.(change, context), undefined);
  }
}

export function runRangeLoad(active: ActivePlugin[], range: VisibleRange) {
  for (const { plugin, context } of grantedTo(active, PluginCapability.EventsRead)) {
    safeCall(plugin.manifest.id, hookLabels.onRangeLoad, () => plugin.hooks.onRangeLoad?.(range, context), undefined);
  }
}
