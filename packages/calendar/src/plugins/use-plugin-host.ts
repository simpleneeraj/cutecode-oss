"use client";

import { toastManager } from "@cutecode/ui/components/toast";
import { useEffect, useMemo, useState, type KeyboardEvent } from "react";

import { calendarIdsOf, pinnedNowOf, toPlainDate } from "../calendar/normalize-event";
import type { CalendarEventData, CalendarEventOccurrence, CalendarProps } from "../calendar/props";
import { useZoneSettings } from "../calendar/settings";
import { weekdayOfIndex } from "../calendar/system-settings";
import { useControllableState } from "../calendar/use-controllable-state";
import { platformOf } from "../keyboard/shortcuts";
import { resolveSettings } from "../locale";
import { isViewKind } from "../parts/calendar-toolbar/view-options";
import { useLiveMessage, type LiveMessage } from "../parts/live-region/use-announcer";
import { pinnedToday } from "../parts/now-line/today";
import { CalendarStatusKind, type CalendarStatus } from "../parts/state/status";
import { ViewKind, type PlainDate, type ViewSettings } from "../types";
import { matchCommand } from "./commands";
import { mergedEventFields } from "./editor-fields";
import { createLazyCache } from "./lazy-contribution";
import type { ActiveView, PluginViewData } from "./plugin-view-host";
import { engineOf, panelEntries, runtimeOf } from "./runtime";
import { safeCall } from "./safe-call";
import { createPluginSession, type PluginSession, type SessionLatest } from "./session";
import { sessionKeyOf } from "./session-key";
import { SourceState, type SourceSnapshot } from "./sources";
import type { PluginToast, PluginViewNavigation, PluginViewProps } from "./types";
import { isPluginViewKey, pluginViewKeyOf, type ViewKey } from "./view-key";

const viewLazy = createLazyCache<PluginViewProps>();

const hostDefaults = {
  view: ViewKind.Week,
  views: [ViewKind.Day, ViewKind.Week, ViewKind.Month, ViewKind.Agenda],
};

const typingTags = ["INPUT", "TEXTAREA", "SELECT"];

const readyStatus: CalendarStatus = { kind: CalendarStatusKind.Ready };

const loadingStatus: CalendarStatus = { kind: CalendarStatusKind.Loading };

export type HostLive = {
  message: LiveMessage;
  speak: (text: string) => void;
};

export type HostCore = {
  live: HostLive;
  settings: ViewSettings;
  session: PluginSession;
  navigation: ReturnType<typeof usePluginNavigation>;
};

export type PluginHostInput = {
  props: CalendarProps;
  core: HostCore;
  snapshot: SourceSnapshot;
};

function showToast({ title, description, kind }: PluginToast) {
  toastManager.add({ title, description, type: kind });
}

function isTypingTarget(target: EventTarget | null): boolean {
  return target instanceof HTMLElement && (target.isContentEditable || typingTags.includes(target.tagName));
}

function useSession(props: CalendarProps, speak: HostLive["speak"], settings: ViewSettings): PluginSession {
  const latest: SessionLatest = { props, events: props.events, speak, toast: showToast };
  const plugins = props.plugins ?? [];
  const [session, setSession] = useState(() => createPluginSession({ plugins, latest, settings, previous: null }));
  const isStale = session.key !== sessionKeyOf(plugins, props.pluginCapabilities);
  if (isStale) {
    setSession(createPluginSession({ plugins, latest, settings, previous: session }));
  }
  useEffect(() => session.start(), [session]);
  return session;
}

function activeViewOf(session: PluginSession, view: ViewKey): ActiveView | null {
  if (!isPluginViewKey(view)) {
    return null;
  }
  for (const active of session.active) {
    const contribution = active.contributes.views?.find((candidate) => pluginViewKeyOf(active.plugin.manifest.id, candidate.id) === view);
    if (contribution !== undefined) {
      return { key: view, contribution, active, Component: viewLazy(contribution.load) };
    }
  }
  return null;
}

function usePluginNavigation(props: CalendarProps, session: PluginSession, timeZone: string) {
  const [date, setDate] = useControllableState<PlainDate>({
    value: props.date === undefined ? undefined : toPlainDate(props.date, timeZone),
    defaultValue: () => (props.defaultDate === undefined ? pinnedToday(pinnedNowOf(props.now), timeZone) : toPlainDate(props.defaultDate, timeZone)),
    onChange: props.onDateChange,
  });
  const [view, setView] = useControllableState<ViewKey>({
    value: props.view,
    defaultValue: props.defaultView ?? hostDefaults.view,
    onChange: props.onViewChange,
  });
  const changeView = (next: ViewKey) => {
    setView(next);
    session.viewChanged(next);
  };
  const views = props.views?.filter(isViewKind) ?? hostDefaults.views;
  const navigation: PluginViewNavigation = { date, onDateChange: setDate, onViewChange: changeView, views };
  return { view, changeView, navigation };
}

function useHostSettings(props: CalendarProps): ViewSettings {
  const { locale, timeZone } = useZoneSettings(props);
  const { weekStartsOn, hourCycle, businessHours } = props;
  return resolveSettings({ locale, timeZone, weekStartsOn: weekdayOfIndex(weekStartsOn), hourCycle, workingHours: businessHours });
}

export function useHostCore(props: CalendarProps): HostCore {
  const settings = useHostSettings(props);
  const live = useLiveMessage();
  const session = useSession(props, live.speak, settings);
  const navigation = usePluginNavigation(props, session, settings.timeZone);
  return { live, settings, session, navigation };
}

function commandHandlerOf(session: PluginSession) {
  return (event: KeyboardEvent) => {
    if (isTypingTarget(event.target)) {
      return;
    }
    const command = matchCommand(event, session.commands, platformOf(navigator.userAgent));
    if (command === null) {
      return;
    }
    event.preventDefault();
    event.stopPropagation();
    const { contribution, active } = command;
    safeCall(command.pluginId, contribution.id, () => contribution.run(active.context), undefined);
  };
}

function viewStatusOf(props: CalendarProps, snapshot: SourceSnapshot): CalendarStatus {
  if (props.loading === true) {
    return loadingStatus;
  }
  if (props.status !== undefined) {
    return props.status;
  }
  return snapshot.state === SourceState.Loading ? loadingStatus : readyStatus;
}

function viewDataOf(props: CalendarProps, session: PluginSession, events: SessionLatest["events"], status: CalendarStatus): PluginViewData {
  const { onEventChange, onEventClick, calendars } = props;
  const clickEvent = (event: CalendarEventData) => {
    session.selectEvent(event);
    const occurrence: CalendarEventOccurrence = { event, start: event.start, end: event.end };
    onEventClick?.(occurrence);
  };
  return {
    events,
    calendars,
    status,
    now: pinnedNowOf(props.now),
    onEventClick: clickEvent,
    onEventChange: onEventChange === undefined ? undefined : session.change,
    onRangeChange: session.rangeChanged,
  };
}

function calendarPropsOf(props: CalendarProps, session: PluginSession, latest: SessionLatest): CalendarProps {
  const { onEventChange, onEventClick } = props;
  const clickEvent = (occurrence: CalendarEventOccurrence) => {
    session.selectEvent(occurrence.event);
    onEventClick?.(occurrence);
  };
  return {
    ...props,
    events: latest.events,
    onRangeChange: session.rangeChanged,
    onEventClick: clickEvent,
    onEventChange: onEventChange === undefined ? undefined : session.change,
  };
}

export function usePluginHost({ props, core, snapshot }: PluginHostInput) {
  const { live, session, settings } = core;
  const { timeZone } = settings;
  const events = useMemo(() => [...props.events, ...snapshot.events], [props.events, snapshot.events]);
  const latest: SessionLatest = { props, events, speak: live.speak, toast: showToast };
  useEffect(() => session.sync(latest, settings));
  const fields = useMemo(() => mergedEventFields(props.eventFields, session.active).fields, [props.eventFields, session]);
  const eventsById = useMemo(() => new Map(events.map((event) => [event.id, event])), [events]);
  const calendarIds = useMemo(() => calendarIdsOf(events, props.calendars), [events, props.calendars]);
  const engine = useMemo(() => engineOf(session.active), [session]);
  const panel = useMemo(() => panelEntries(session.active), [session]);
  const { view, changeView, navigation } = core.navigation;
  const calendarProps = calendarPropsOf(props, session, latest);
  const builtInView = isPluginViewKey(view) ? hostDefaults.view : view;
  const controlled = { date: navigation.date, onDateChange: navigation.onDateChange, view: builtInView, onViewChange: changeView };
  return {
    runtime: runtimeOf({ session, engine, eventsById, calendarIds, timeZone, onPluginView: changeView }),
    calendarProps: { ...calendarProps, ...controlled, eventFields: fields },
    activeView: activeViewOf(session, view),
    viewNavigation: navigation,
    viewData: viewDataOf(props, session, events, viewStatusOf(props, snapshot)),
    settings,
    panel,
    message: live.message,
    isBusy: snapshot.state === SourceState.Loading,
    onKeyDown: commandHandlerOf(session),
  };
}
