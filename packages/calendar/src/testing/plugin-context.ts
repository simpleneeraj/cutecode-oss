import type { CalendarEventChange, CalendarEventInput, VisibleRange } from "../calendar/props";
import { effectiveCapabilities, type PluginAllowlist } from "../plugins/capabilities";
import { createPluginContext } from "../plugins/context";
import { createEmitter } from "../plugins/emitter";
import type { CalendarPlugin, PluginContext, PluginToast } from "../plugins/types";

export type TestContextOptions = {
  range?: VisibleRange | null;
  events?: CalendarEventInput[];
  locale?: string;
  allowlist?: PluginAllowlist;
};

export type TestContext<Settings> = {
  context: PluginContext<Settings>;
  emitter: ReturnType<typeof createEmitter>;
  toasts: PluginToast[];
  announcements: string[];
  changes: CalendarEventChange[];
};

export function createTestContext<Settings>(plugin: CalendarPlugin<Settings>, options: TestContextOptions = {}): TestContext<Settings> {
  const emitter = createEmitter();
  const toasts: PluginToast[] = [];
  const announcements: string[] = [];
  const changes: CalendarEventChange[] = [];
  const controller = new AbortController();
  const state = { range: options.range ?? null, selectedEvent: null, locale: options.locale ?? "en-US" };
  const bridge = {
    state,
    emitter,
    announce: (text: string) => announcements.push(text),
    toast: (toast: PluginToast) => toasts.push(toast),
    signal: () => controller.signal,
    events: {
      list: () => options.events ?? [],
      update: (change: CalendarEventChange) => changes.push(change),
    },
  };
  const capabilities = effectiveCapabilities(plugin.manifest, options.allowlist);
  return { context: createPluginContext(plugin, capabilities, bridge), emitter, toasts, announcements, changes };
}
