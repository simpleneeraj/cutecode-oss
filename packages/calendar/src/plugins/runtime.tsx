"use client";

import { Button } from "@cutecode/ui/components/button";
import type { Icon } from "@solar-icons/react/lib/types";
import { Skeleton } from "@cutecode/ui/components/skeleton";
import { Suspense } from "react";

import type { CalendarEventInput } from "../calendar/props";
import { slotOutput } from "../calendar/lookup";
import type { CalendarIds } from "../calendar/normalize-event";
import { sourceIdOf } from "../calendar/normalize-event";
import type { NewEventSlot, RepeatFieldProps, RepeatSlot } from "../parts/quick-event/target";
import type { CalendarViewProps } from "../parts/time-grid/props";
import type { CalendarEvent, EventOccurrence } from "../types";
import { pluginShortcutGroups } from "./commands";
import { createLazyCache } from "./lazy-contribution";
import { orderContributions } from "./order";
import { PluginSlot, type SlotEntry } from "./plugin-slot";
import type { PluginRuntime, PluginViewOption, RuntimeEngine } from "./runtime-context";
import { safeCall } from "./safe-call";
import type { PluginSession } from "./session";
import { pluginStyles, pluginViewStyles } from "./style";
import {
  ToolbarPlacement,
  type ActivePlugin,
  type DecorationProps,
  type PluginContributes,
  type PluginSlotProps,
} from "./types";
import { pluginViewKeyOf, type PluginViewKey } from "./view-key";

export type RuntimeInput = {
  session: PluginSession;
  engine: RuntimeEngine;
  eventsById: ReadonlyMap<string, CalendarEventInput>;
  calendarIds: CalendarIds;
  timeZone: string;
  onPluginView: (key: PluginViewKey) => void;
};

type ActionButtonProps = {
  label: string;
  icon?: Icon;
  onClick: () => void;
};

type Picked<Item> = (contributes: PluginContributes) => Item[] | undefined;

const styles = pluginStyles();
const viewStyles = pluginViewStyles();

const slotLazy = createLazyCache<PluginSlotProps>();
const decorationLazy = createLazyCache<DecorationProps>();
const repeatLazy = createLazyCache<RepeatFieldProps>();
const dayViewLazy = createLazyCache<CalendarViewProps>();

function ordered<Item extends { order?: number }>(active: ActivePlugin[], pick: Picked<Item>) {
  const byId = new Map(active.map((entry) => [entry.plugin.manifest.id, entry]));
  const groups = active.map((entry) => ({ pluginId: entry.plugin.manifest.id, items: pick(entry.contributes) }));
  return orderContributions(groups).flatMap((item) => {
    const owner = byId.get(item.pluginId);
    return owner === undefined ? [] : [{ ...item, active: owner }];
  });
}

function repeatOf(active: ActivePlugin[]): RepeatSlot | undefined {
  const load = active.map((entry) => entry.contributes.engine?.repeatField).find((loader) => loader !== undefined);
  if (load === undefined) {
    return undefined;
  }
  const RepeatField = repeatLazy(load);
  return (field) => (
    <Suspense fallback={<Skeleton className={styles.toolbarFallback()} />}>
      <RepeatField {...field} />
    </Suspense>
  );
}

function dayViewOf(active: ActivePlugin[]): RuntimeEngine["renderDay"] {
  const load = active.map((entry) => entry.contributes.engine?.dayView).find((loader) => loader !== undefined);
  if (load === undefined) {
    return undefined;
  }
  const DayView = dayViewLazy(load);
  return (view) => (
    <Suspense fallback={<Skeleton aria-busy="true" className={viewStyles.fallback()} />}>
      <DayView {...view} />
    </Suspense>
  );
}

export function engineOf(active: ActivePlugin[]): RuntimeEngine {
  const engines = active.flatMap((entry) => (entry.contributes.engine === undefined ? [] : [entry.contributes.engine]));
  const constraints = engines.flatMap((engine) => engine.constraints ?? []);
  return {
    expand: engines.find((engine) => engine.expand)?.expand,
    applyChange: engines.find((engine) => engine.applyChange)?.applyChange,
    columns: engines.find((engine) => engine.columns)?.columns,
    secondaryZone: engines.find((engine) => engine.secondaryZone)?.secondaryZone,
    secondaryZoneOf: engines.find((engine) => engine.secondaryZoneOf)?.secondaryZoneOf,
    rule: engines.find((engine) => engine.rule)?.rule,
    constraints: constraints.length > 0 ? constraints : undefined,
    repeat: repeatOf(active),
    renderDay: dayViewOf(active),
  };
}

function viewsOf(active: ActivePlugin[]): PluginViewOption[] {
  return ordered(active, (contributes) => contributes.views).map((item) => ({
    key: pluginViewKeyOf(item.pluginId, item.contribution.id),
    label: item.active.context.t(item.contribution.label),
    icon: item.contribution.icon,
  }));
}

function toolbarEntries(active: ActivePlugin[], placement: ToolbarPlacement): SlotEntry<PluginSlotProps>[] {
  return ordered(active, (contributes) => contributes.toolbar)
    .filter((item) => (item.contribution.placement ?? ToolbarPlacement.Inline) === placement)
    .map((item) => ({
      key: `${item.pluginId}/${item.contribution.id}`,
      pluginId: item.pluginId,
      label: item.contribution.id,
      Component: slotLazy(item.contribution.load),
      props: { context: item.active.context },
    }));
}

export function panelEntries(active: ActivePlugin[]): SlotEntry<PluginSlotProps>[] {
  return ordered(active, (contributes) => contributes.panel).map((item) => ({
    key: `${item.pluginId}/${item.contribution.id}`,
    pluginId: item.pluginId,
    label: item.contribution.id,
    Component: slotLazy(item.contribution.load),
    props: { context: item.active.context },
  }));
}

function decorationsRenderer(active: ActivePlugin[], eventsById: RuntimeInput["eventsById"]) {
  const decorations = ordered(active, (contributes) => contributes.eventDecorations);
  return (event: CalendarEvent) => {
    const input = eventsById.get(sourceIdOf(event)) ?? eventsById.get(event.id);
    if (decorations.length === 0 || input === undefined) {
      return null;
    }
    const entries = decorations
      .filter((item) => safeCall(item.pluginId, "when", () => item.contribution.when(input), false))
      .map((item) => ({
        key: `${item.pluginId}/${item.contribution.id}`,
        pluginId: item.pluginId,
        label: item.contribution.id,
        Component: decorationLazy(item.contribution.load),
        props: { context: item.active.context, event: input },
      }));
    return entries.length === 0 ? null : (
      <span className={styles.decorations()} data-slot="plugin-decorations">
        <PluginSlot entries={entries} fallback={null} />
      </span>
    );
  };
}

function eventActionsRenderer(active: ActivePlugin[], eventsById: RuntimeInput["eventsById"]) {
  const actions = ordered(active, (contributes) => contributes.actions?.event);
  return (occurrence: EventOccurrence) => {
    const input = eventsById.get(sourceIdOf(occurrence.event));
    const shown = actions.filter(
      (item) => input !== undefined && safeCall(item.pluginId, "when", () => item.contribution.when?.(input) ?? true, false),
    );
    if (input === undefined || shown.length === 0) {
      return null;
    }
    return (
      <div className={styles.actions()} data-slot="plugin-event-actions">
        {shown.map(({ pluginId, contribution, active: owner }) => (
          <ActionButton
            key={`${pluginId}/${contribution.id}`}
            icon={contribution.icon}
            label={owner.context.t(contribution.label)}
            onClick={() => safeCall(pluginId, contribution.id, () => contribution.run(input, owner.context), undefined)}
          />
        ))}
      </div>
    );
  };
}

function ActionButton({ label, icon: ActionIcon, onClick }: ActionButtonProps) {
  return (
    <Button onClick={onClick} size="sm" variant="outline">
      {ActionIcon && <ActionIcon aria-hidden="true" />}
      {label}
    </Button>
  );
}

function slotActionsRenderer(active: ActivePlugin[], timeZone: string, calendarIds: CalendarIds) {
  const actions = ordered(active, (contributes) => contributes.actions?.slot);
  return (slot: NewEventSlot) => {
    if (actions.length === 0) {
      return null;
    }
    const output = slotOutput(slot, timeZone, calendarIds);
    return (
      <div className={styles.actions()} data-slot="plugin-slot-actions">
        {actions.map(({ pluginId, contribution, active: owner }) => (
          <ActionButton
            key={`${pluginId}/${contribution.id}`}
            icon={contribution.icon}
            label={owner.context.t(contribution.label)}
            onClick={() => safeCall(pluginId, contribution.id, () => contribution.run(output, owner.context), undefined)}
          />
        ))}
      </div>
    );
  };
}

function toolbarRenderer(active: ActivePlugin[], placement: ToolbarPlacement) {
  const entries = toolbarEntries(active, placement);
  const isInline = placement === ToolbarPlacement.Inline;
  const fallback = isInline ? <Skeleton className={styles.toolbarFallback()} /> : null;
  const className = isInline ? styles.toolbar() : styles.below();
  return () =>
    entries.length === 0 ? null : (
      <div className={className} data-slot={`plugin-toolbar-${placement}`}>
        <PluginSlot entries={entries} fallback={fallback} />
      </div>
    );
}

export function runtimeOf({ session, engine, eventsById, calendarIds, timeZone, onPluginView }: RuntimeInput): PluginRuntime {
  const { active, commands } = session;
  return {
    engine,
    views: viewsOf(active),
    onPluginView,
    shortcutGroupsOf: (platform) => pluginShortcutGroups(commands, platform),
    renderToolbar: toolbarRenderer(active, ToolbarPlacement.Inline),
    renderBelowToolbar: toolbarRenderer(active, ToolbarPlacement.Below),
    renderDecorations: decorationsRenderer(active, eventsById),
    renderEventActions: eventActionsRenderer(active, eventsById),
    renderSlotActions: slotActionsRenderer(active, timeZone, calendarIds),
  };
}
