import type { CalendarEventChange, CalendarEventData, CalendarEventInput, CalendarProps, VisibleRange } from "../calendar/props";
import { allowedContributions, capabilitiesOf, type PluginAllowlist } from "./capabilities";
import { changeRunnerOf, type ChangeRunner } from "./change-runner";
import { boundCommands, type BoundCommand } from "./commands";
import { createPluginContext, type PluginBridge, type PluginState } from "./context";
import { createEmitter, type PluginEmitter } from "./emitter";
import { runRangeLoad } from "./hooks";
import { reportDevIssues } from "./report-dev-issues";
import { safeCall } from "./safe-call";
import { nextChurn, reportChurn, sessionKeyOf, type SessionChurn } from "./session-key";
import type { EngineNeeds } from "./dev-checks";
import type { BoundSource, SourceEntry } from "./sources";
import type { ViewSettings } from "../types";
import { PluginToastKind, type ActivePlugin, type CalendarPlugin, type PluginEvents, type PluginToast } from "./types";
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
  churn: SessionChurn;
  active: ActivePlugin[];
  commands: BoundCommand[];
  bounds: BoundSource[];
  notifyFailed: (entry: SourceEntry) => void;
  on: PluginEmitter["on"];
  start: () => () => void;
  sync: (latest: SessionLatest, settings: ViewSettings) => void;
  range: () => VisibleRange | null;
  rangeChanged: (range: VisibleRange) => void;
  viewChanged: (view: ViewKey) => void;
  selectEvent: (event: CalendarEventData | null) => void;
  change: (change: CalendarEventChange) => unknown;
};

export const sessionCopy = {
  sourceFailed: (name: string) => `${name} could not load`,
  sourceFailedDescription: "Your own events are still here.",
};

function rangeKeyOf(range: VisibleRange | null): string | null {
  return range === null ? null : `${range.startStr}|${range.endStr}|${range.view}|${range.timeZone}`;
}

function eventsOf(holder: SessionHolder): () => PluginEvents {
  const helpers: Required<PluginEvents> = {
    list: () => holder.latest.events,
    update: (change) => void holder.change(change),
    create: async (event) => {
      await holder.latest.props.onEventCreate?.(event);
    },
    remove: (deletion) => holder.latest.props.onEventDelete?.(deletion),
  };
  return () => {
    const { onEventChange, onEventCreate, onEventDelete } = holder.latest.props;
    return {
      list: helpers.list,
      update: onEventChange === undefined ? undefined : helpers.update,
      create: onEventCreate === undefined ? undefined : helpers.create,
      remove: onEventDelete === undefined ? undefined : helpers.remove,
    };
  };
}

function bridgeOf(holder: SessionHolder, state: PluginState): PluginBridge {
  return {
    state,
    emitter: createEmitter(),
    announce: (text) => holder.latest.speak(text),
    toast: (toast) => holder.latest.toast(toast),
    signal: () => holder.controller.signal,
    events: eventsOf(holder),
  };
}

function activePluginsOf(plugins: CalendarPlugin[], allowlist: PluginAllowlist | undefined, bridge: PluginBridge): ActivePlugin[] {
  return plugins.map((plugin) => {
    const capabilities = capabilitiesOf(plugin, allowlist);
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

function starterOf(active: ActivePlugin[], holder: SessionHolder, bridge: PluginBridge, report: () => void) {
  let isReported = false;
  return () => {
    holder.controller = new AbortController();
    const cleanups = startPlugins(active);
    const { range } = bridge.state;
    if (range !== null) {
      bridge.emitter.emit("rangeChange", range);
      runRangeLoad(active, range);
    }
    if (!isReported) {
      isReported = true;
      report();
    }
    return () => {
      cleanups.forEach((cleanup) => cleanup());
      holder.controller.abort();
    };
  };
}

function rangeChangerOf(active: ActivePlugin[], holder: SessionHolder, bridge: PluginBridge) {
  const { state, emitter } = bridge;
  return (next: VisibleRange) => {
    const isSame = rangeKeyOf(next) === rangeKeyOf(state.range);
    if (isSame) {
      return;
    }
    state.range = next;
    emitter.emit("rangeChange", next);
    runRangeLoad(active, next);
    holder.latest.props.onRangeChange?.(next);
  };
}

export type SessionInput = {
  plugins: CalendarPlugin[];
  latest: SessionLatest;
  settings: ViewSettings;
  previous: PluginSession | null;
};

function engineNeedsOf(props: CalendarProps): EngineNeeds {
  return {
    secondaryZoneOf: props.secondaryTimeZone !== undefined,
    rule: props.events.some((event) => typeof event.rrule === "string"),
  };
}

function syncOf(holder: SessionHolder, bridge: PluginBridge): PluginSession["sync"] {
  const { state, emitter } = bridge;
  return (next, nextSettings) => {
    holder.latest = next;
    const isNewLocale = state.viewSettings.locale !== nextSettings.locale;
    state.viewSettings = nextSettings;
    if (isNewLocale) {
      emitter.emit("localeChange", nextSettings.locale);
    }
  };
}

export function createPluginSession({ plugins, latest, settings, previous }: SessionInput): PluginSession {
  const allowlist = latest.props.pluginCapabilities;
  const holder: SessionHolder = { latest, controller: new AbortController(), change: () => undefined };
  const state: PluginState = { range: previous?.range() ?? null, selectedEvent: null, viewSettings: settings };
  const churn = nextChurn(previous?.churn, Date.now());
  const bridge = bridgeOf(holder, state);
  const { emitter } = bridge;
  const active = activePluginsOf(plugins, allowlist, bridge);
  holder.change = changeRunnerOf(active, () => holder.latest);
  const report = () => {
    const { props } = holder.latest;
    reportDevIssues({ plugins, calendarVersion, appFields: props.eventFields, allowlist, needs: engineNeedsOf(props) });
    reportChurn(churn);
  };
  return {
    key: sessionKeyOf(plugins, allowlist),
    churn,
    active,
    commands: boundCommands(active),
    bounds: boundSourcesOf(active),
    notifyFailed: failureNotifier(plugins, holder),
    on: emitter.on,
    start: starterOf(active, holder, bridge, report),
    sync: syncOf(holder, bridge),
    range: () => state.range,
    rangeChanged: rangeChangerOf(active, holder, bridge),
    viewChanged: (view) => emitter.emit("viewChange", view),
    selectEvent: (event) => {
      state.selectedEvent = event;
      emitter.emit("eventSelect", event);
    },
    change: (proposed) => holder.change(proposed),
  };
}
