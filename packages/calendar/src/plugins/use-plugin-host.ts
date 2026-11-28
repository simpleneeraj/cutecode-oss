"use client";

import { toastManager } from "@cutecode/ui/components/toast";
import { useEffect, useMemo, useState, type KeyboardEvent } from "react";

import { toPlainDate } from "../calendar/normalize-event";
import type { CalendarEventData, CalendarEventOccurrence, CalendarProps } from "../calendar/props";
import { systemSettings, todayIn, weekdayOfIndex } from "../calendar/settings";
import { useControllableState } from "../calendar/use-controllable-state";
import { platformOf } from "../keyboard/shortcuts";
import { resolveSettings } from "../locale";
import { isViewKind } from "../parts/calendar-toolbar/view-options";
import { useLiveMessage, type LiveMessage } from "../parts/live-region/use-announcer";
import { CalendarStatusKind, type CalendarStatus } from "../parts/state/status";
import { ViewKind, type PlainDate } from "../types";
import { matchCommand } from "./commands";
import { mergedEventFields } from "./editor-fields";
import { createLazyCache } from "./lazy-contribution";
import type { ActiveView, PluginViewData } from "./plugin-view-host";
import { engineOf, panelEntries, runtimeOf } from "./runtime";
import { safeCall } from "./safe-call";
import { createPluginSession, sessionKeyOf, type PluginSession, type SessionLatest } from "./session";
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

export type HostLive = {
  message: LiveMessage;
  speak: (text: string) => void;
};

export type HostCore = {
  live: HostLive;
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

function useSession(props: CalendarProps, speak: HostLive["speak"], locale: string): PluginSession {
  const latest: SessionLatest = { props, events: props.events, speak, toast: showToast };
  const plugins = props.plugins ?? [];
  const [session, setSession] = useState(() => createPluginSession({ plugins, latest, locale, range: null }));
  const isStale = session.key !== sessionKeyOf(plugins, props.pluginCapabilities);
  if (isStale) {
    setSession(createPluginSession({ plugins, latest, locale, range: session.range() }));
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
    defaultValue: () => (props.defaultDate === undefined ? todayIn(timeZone) : toPlainDate(props.defaultDate, timeZone)),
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

export function useHostCore(props: CalendarProps): HostCore {
  const [system] = useState(systemSettings);
  const live = useLiveMessage();
  const session = useSession(props, live.speak, props.locale ?? system.locale);
  const navigation = usePluginNavigation(props, session, props.timeZone ?? system.timeZone);
  return { live, session, navigation };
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
    const { contribution, active } = command;
    safeCall(command.pluginId, contribution.id, () => contribution.run(active.context), undefined);
  };
}

function viewDataOf(props: CalendarProps, session: PluginSession, events: SessionLatest["events"]): PluginViewData {
  const { onEventChange, onEventClick, status, calendars } = props;
  const clickEvent = (event: CalendarEventData) => {
    session.selectEvent(event);
    const occurrence: CalendarEventOccurrence = { event, start: event.start, end: event.end };
    onEventClick?.(occurrence);
  };
  return {
    events,
    calendars,
    status: status ?? readyStatus,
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
  const { live, session } = core;
  const [system] = useState(systemSettings);
  const locale = props.locale ?? system.locale;
  const timeZone = props.timeZone ?? system.timeZone;
  const events = useMemo(() => [...props.events, ...snapshot.events], [props.events, snapshot.events]);
  const latest: SessionLatest = { props, events, speak: live.speak, toast: showToast };
  useEffect(() => session.sync(latest, locale));
  const fields = useMemo(() => mergedEventFields(props.eventFields, session.active).fields, [props.eventFields, session]);
  const eventsById = useMemo(() => new Map(events.map((event) => [event.id, event])), [events]);
  const engine = useMemo(() => engineOf(session.active), [session]);
  const panel = useMemo(() => panelEntries(session.active), [session]);
  const { view, changeView, navigation } = core.navigation;
  const { weekStartsOn, hourCycle, businessHours } = props;
  const settings = resolveSettings({ locale, timeZone, weekStartsOn: weekdayOfIndex(weekStartsOn), hourCycle, workingHours: businessHours });
  const calendarProps = calendarPropsOf(props, session, latest);
  const builtInView = isPluginViewKey(view) ? hostDefaults.view : view;
  const controlled = { date: navigation.date, onDateChange: navigation.onDateChange, view: builtInView, onViewChange: changeView };
  return {
    runtime: runtimeOf({ session, engine, eventsById, timeZone, onPluginView: changeView }),
    calendarProps: { ...calendarProps, ...controlled, eventFields: fields },
    activeView: activeViewOf(session, view),
    viewNavigation: navigation,
    viewData: viewDataOf(props, session, events),
    settings,
    panel,
    message: live.message,
    isBusy: snapshot.state === SourceState.Loading,
    onKeyDown: commandHandlerOf(session),
  };
}
