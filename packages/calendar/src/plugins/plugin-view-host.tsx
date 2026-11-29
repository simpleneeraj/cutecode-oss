"use client";

import { Skeleton } from "@cutecode/ui/components/skeleton";
import { Suspense, use, useMemo } from "react";

import { visibleRangeOf } from "../calendar/get-visible-range";
import type { CalendarEventChange, CalendarEventData, CalendarEventInput, CalendarInput, VisibleRange } from "../calendar/props";
import { CalendarToolbar } from "../parts/calendar-toolbar";
import { rangeHeading } from "../parts/calendar-toolbar/heading";
import { pinnedToday } from "../parts/now-line/today";
import type { CalendarStatus } from "../parts/state/status";
import { StatusBanners } from "../parts/state/status-banners";
import type { IsoDateTime, PlainDate, ViewSettings } from "../types";
import { PluginCapability } from "./capabilities";
import { ContributionBoundary } from "./contribution-boundary";
import type { LazySlot } from "./lazy-contribution";
import { PluginRuntimeContext } from "./runtime-context";
import { pluginViewStyles } from "./style";
import type { ActivePlugin, PluginViewNavigation, PluginViewProps, ViewContribution } from "./types";
import { eventsInRange, viewCalendarDataOf, type ViewCalendarInput, type ViewEngine } from "./view-events";
import { ruleRange, ruleStep, type ViewKey } from "./view-key";

export type ActiveView = {
  key: ViewKey;
  contribution: ViewContribution;
  active: ActivePlugin;
  Component: LazySlot<PluginViewProps>;
};

export type PluginViewData = {
  events: CalendarEventInput[];
  calendars?: CalendarInput[];
  status: CalendarStatus;
  now?: IsoDateTime;
  onEventClick: (event: CalendarEventData) => void;
  onEventChange?: (change: CalendarEventChange) => void;
  onRangeChange: (range: VisibleRange) => void;
};

type PluginViewHostProps = {
  view: ActiveView;
  navigation: PluginViewNavigation;
  settings: ViewSettings;
  data: PluginViewData;
};

const styles = pluginViewStyles();

const hiddenEvents: CalendarEventInput[] = [];

function stepsOf(rule: ViewContribution["range"], navigation: PluginViewNavigation, today: () => PlainDate) {
  return {
    onPrevious: () => navigation.onDateChange(ruleStep(rule, navigation.date, -1)),
    onNext: () => navigation.onDateChange(ruleStep(rule, navigation.date, 1)),
    onToday: () => navigation.onDateChange(today()),
  };
}

function rangeReporterOf(range: VisibleRange, onRangeChange: PluginViewData["onRangeChange"]) {
  return (node: HTMLDivElement | null) => {
    const isAttached = node !== null;
    if (isAttached) {
      onRangeChange(range);
    }
  };
}

function useViewCalendarData({ events, calendars }: ViewCalendarInput, timeZone: string, engine: ViewEngine) {
  const { expand, rule } = engine;
  return useMemo(
    () => viewCalendarDataOf({ events, calendars }, timeZone, { expand, rule }),
    [events, calendars, timeZone, expand, rule],
  );
}

function PluginViewHost({ view, navigation, settings, data }: PluginViewHostProps) {
  const { contribution, active, Component } = view;
  const range = ruleRange(contribution.range, navigation.date, settings);
  const visible = { ...visibleRangeOf(range), view: view.key };
  const canWrite = active.capabilities.has(PluginCapability.EventsWrite);
  const events = active.capabilities.has(PluginCapability.EventsRead) ? data.events : hiddenEvents;
  const { engine } = use(PluginRuntimeContext);
  const calendarData = useViewCalendarData({ events, calendars: data.calendars }, settings.timeZone, engine);

  return (
    <div ref={rangeReporterOf(visible, data.onRangeChange)} className={styles.root()} data-slot="plugin-view">
      <CalendarToolbar
        heading={rangeHeading(range, settings)}
        onViewChange={navigation.onViewChange}
        steps={stepsOf(contribution.range, navigation, () => pinnedToday(data.now, settings.timeZone))}
        view={view.key}
        views={navigation.views}
      />
      <StatusBanners status={data.status} />
      <div className={styles.surface()}>
        <ContributionBoundary label={contribution.id} pluginId={active.plugin.manifest.id}>
          <Suspense fallback={<Skeleton aria-busy="true" className={styles.fallback()} />}>
            <Component
              context={active.context}
              data={calendarData}
              events={eventsInRange(events, range, engine)}
              onEventChange={canWrite ? data.onEventChange : undefined}
              onEventClick={data.onEventClick}
              navigation={navigation}
              now={data.now}
              range={visible}
              settings={settings}
              status={data.status}
            />
          </Suspense>
        </ContributionBoundary>
      </div>
    </div>
  );
}

export { PluginViewHost };
