import type {
  CalendarEventChange,
  CalendarEventData,
  CalendarEventInput,
  CalendarProps,
  VisibleRange,
} from "../calendar/props";
import { allowedContributions, effectiveCapabilities, type PluginAllowlist } from "./capabilities";
import { boundCommands, type BoundCommand } from "./commands";
import { createPluginContext, type PluginBridge, type PluginState } from "./context";
import { createEmitter } from "./emitter";
import { runAfterChange, runBeforeChange, runRangeLoad } from "./hooks";
import { reportDevIssues } from "./report-dev-issues";
import { safeCall } from "./safe-call";
import { createSourceStore, type BoundSource, type SourceEntry, type SourceStore } from "./sources";
import { PluginToastKind, type ActivePlugin, type CalendarPlugin, type PluginToast } from "./types";
import { calendarVersion } from "./version";
import type { ViewKey } from "./view-key";

export type SessionLatest = {
  props: CalendarProps;
  events: CalendarEventInput[];
  speak: (text: string) => void;
  toast: (toast: PluginToast) => void;
};

export type PluginSession = {
  key: string;
  active: ActivePlugin[];
  commands: BoundCommand[];
  sources: SourceStore;
  start: () => () => void;
  sync: (latest: SessionLatest, locale: string) => void;
  range: () => VisibleRange | null;
  rangeChanged: (range: VisibleRange) => void;
  viewChanged: (view: ViewKey) => void;
  selectEvent: (event: CalendarEventData | null) => void;
  change: (change: CalendarEventChange) => unknown;
};

type ChangeRunner = PluginSession["change"];

export const sessionCopy = {
  denied: "That change is not allowed.",
  sourceFailed: (name: string) => `${name} could not load`,
  sourceFailedDescription: "Your own events are still here.",
};

const pluginKeys = new WeakMap<CalendarPlugin, number>();
const pluginKeyCounter = { last: 0 };

function pluginKeyOf(plugin: CalendarPlugin): number {
  const known = pluginKeys.get(plugin);
  if (known !== undefined) {
    return known;
  }
  pluginKeyCounter.last += 1;
  pluginKeys.set(plugin, pluginKeyCounter.last);
  return pluginKeyCounter.last;
}

export function sessionKeyOf(plugins: CalendarPlugin[], allowlist: PluginAllowlist | undefined): string {
  return JSON.stringify([plugins.map(pluginKeyOf), allowlist ?? null]);
}

function rangeKeyOf(range: VisibleRange | null): string | null {
  return range === null ? null : `${range.startStr}|${range.endStr}|${range.view}|${range.timeZone}`;
}

function bridgeOf(holder: SessionHolder, state: PluginState): PluginBridge {
  return {
    state,
    emitter: createEmitter(),
    announce: (text) => holder.latest.speak(text),
    toast: (toast) => holder.latest.toast(toast),
    signal: () => holder.controller.signal,
    events: {
      list: () => holder.latest.events,
      update: (change) => void holder.change(change),
      create: (event) => void holder.latest.props.onEventCreate?.(event),
      remove: (deletion) => holder.latest.props.onEventDelete?.(deletion),
    },
  };
}

function activePluginsOf(plugins: CalendarPlugin[], allowlist: PluginAllowlist | undefined, bridge: PluginBridge): ActivePlugin[] {
  return plugins.map((plugin) => {
    const capabilities = effectiveCapabilities(plugin.manifest, allowlist);
    const contributes = allowedContributions(plugin, capabilities);
    return { plugin, contributes, capabilities, context: createPluginContext(plugin, capabilities, bridge) };
  });
}

function boundSourcesOf(active: ActivePlugin[]): BoundSource[] {
  return active.flatMap(({ plugin, contributes, context }) =>
    (contributes.sources ?? []).map((source) => ({ pluginId: plugin.manifest.id, source, context })),
  );
}

function startPlugins(active: ActivePlugin[]): (() => void)[] {
  return active.flatMap(({ plugin, context }) => {
    const cleanup = safeCall(plugin.manifest.id, "setup", () => plugin.setup?.(context), undefined);
    return cleanup === undefined ? [] : [() => safeCall(plugin.manifest.id, "dispose", cleanup, undefined)];
  });
}

type SessionHolder = {
  latest: SessionLatest;
  controller: AbortController;
  change: ChangeRunner;
};

function failureNotifier(plugins: CalendarPlugin[], holder: SessionHolder) {
  return (entry: SourceEntry) => {
    const name = plugins.find((plugin) => plugin.manifest.id === entry.pluginId)?.manifest.name ?? entry.pluginId;
    const title = sessionCopy.sourceFailed(name);
    holder.latest.speak(`${title}. ${sessionCopy.sourceFailedDescription}`);
    holder.latest.toast({ title, description: sessionCopy.sourceFailedDescription, kind: PluginToastKind.Error });
  };
}

function hookedChange(active: ActivePlugin[], holder: SessionHolder) {
  return async (proposed: CalendarEventChange) => {
    const verdict = await runBeforeChange(active, proposed);
    if (!verdict.allow) {
      const reason = verdict.reason ?? sessionCopy.denied;
      holder.latest.speak(reason);
      holder.latest.toast({ title: reason, kind: PluginToastKind.Warning });
      throw new Error(reason);
    }
    const result = await holder.latest.props.onEventChange?.(proposed);
    runAfterChange(active, proposed);
    return result;
  };
}

function changeRunnerOf(active: ActivePlugin[], holder: SessionHolder): ChangeRunner {
  const hasHooks = active.some(({ plugin }) => plugin.hooks.beforeChange !== undefined || plugin.hooks.afterChange !== undefined);
  if (!hasHooks) {
    return (proposed) => holder.latest.props.onEventChange?.(proposed);
  }
  const run = hookedChange(active, holder);
  return (proposed) => {
    const saving = run(proposed);
    saving.catch(() => undefined);
    return saving;
  };
}

function starterOf(active: ActivePlugin[], holder: SessionHolder, sources: SourceStore, state: PluginState, report: () => void) {
  let isReported = false;
  return () => {
    holder.controller = new AbortController();
    const cleanups = startPlugins(active);
    if (state.range !== null) {
      sources.load(state.range);
    }
    if (!isReported) {
      isReported = true;
      report();
    }
    return () => {
      cleanups.forEach((cleanup) => cleanup());
      holder.controller.abort();
      sources.dispose();
    };
  };
}

function rangeChangerOf(active: ActivePlugin[], holder: SessionHolder, bridge: PluginBridge, sources: SourceStore) {
  const { state, emitter } = bridge;
  return (next: VisibleRange) => {
    const isSame = rangeKeyOf(next) === rangeKeyOf(state.range);
    if (isSame) {
      return;
    }
    state.range = next;
    emitter.emit("rangeChange", next);
    sources.load(next);
    runRangeLoad(active, next);
    holder.latest.props.onRangeChange?.(next);
  };
}

export type SessionInput = {
  plugins: CalendarPlugin[];
  latest: SessionLatest;
  locale: string;
  range: VisibleRange | null;
};

export function createPluginSession({ plugins, latest, locale, range }: SessionInput): PluginSession {
  const allowlist = latest.props.pluginCapabilities;
  const holder: SessionHolder = { latest, controller: new AbortController(), change: () => undefined };
  const state: PluginState = { range, selectedEvent: null, locale };
  const bridge = bridgeOf(holder, state);
  const { emitter } = bridge;
  const active = activePluginsOf(plugins, allowlist, bridge);
  holder.change = changeRunnerOf(active, holder);
  const sources = createSourceStore(boundSourcesOf(active), failureNotifier(plugins, holder));
  const report = () => reportDevIssues({ plugins, calendarVersion, appFields: holder.latest.props.eventFields, allowlist });
  return {
    key: sessionKeyOf(plugins, allowlist),
    active,
    commands: boundCommands(active),
    sources,
    start: starterOf(active, holder, sources, state, report),
    sync: (next, nextLocale) => {
      holder.latest = next;
      if (state.locale !== nextLocale) {
        state.locale = nextLocale;
        emitter.emit("localeChange", nextLocale);
      }
    },
    range: () => state.range,
    rangeChanged: rangeChangerOf(active, holder, bridge, sources),
    viewChanged: (view) => emitter.emit("viewChange", view),
    selectEvent: (event) => {
      state.selectedEvent = event;
      emitter.emit("eventSelect", event);
    },
    change: (proposed) => holder.change(proposed),
  };
}
