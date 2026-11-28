import type { Icon } from "@solar-icons/react/lib/types";
import { createContext, type ReactNode } from "react";

import type { KeyPlatform, ShortcutGroup } from "../keyboard/shortcuts";
import type { NewEventSlot, RepeatSlot } from "../parts/quick-event/target";
import type { SecondaryZone } from "../parts/time-grid/gutter-labels";
import type { CalendarViewProps } from "../parts/time-grid/props";
import type { CalendarEvent, CalendarExtensions, EventOccurrence } from "../types";
import type { PluginEngine } from "./types";
import type { PluginViewKey } from "./view-key";

export type PluginViewOption = {
  key: PluginViewKey;
  label: string;
  icon: Icon;
};

export type RuntimeEngine = Pick<CalendarExtensions, "expand" | "applyChange" | "constraints" | "columns"> &
  Pick<PluginEngine, "secondaryZoneOf" | "rule"> & {
  secondaryZone?: SecondaryZone;
  repeat?: RepeatSlot;
  renderDay?: (view: CalendarViewProps) => ReactNode;
};

export type PluginRuntime = {
  engine: RuntimeEngine;
  views: PluginViewOption[];
  onPluginView: (key: PluginViewKey) => void;
  shortcutGroupsOf: (platform: KeyPlatform) => ShortcutGroup[];
  renderToolbar: () => ReactNode;
  renderBelowToolbar: () => ReactNode;
  renderDecorations: (event: CalendarEvent) => ReactNode;
  renderEventActions: (occurrence: EventOccurrence) => ReactNode;
  renderSlotActions: (slot: NewEventSlot) => ReactNode;
};

const renderNothing = () => null;

export const emptyRuntime: PluginRuntime = {
  engine: {},
  views: [],
  onPluginView: renderNothing,
  shortcutGroupsOf: () => [],
  renderToolbar: renderNothing,
  renderBelowToolbar: renderNothing,
  renderDecorations: renderNothing,
  renderEventActions: renderNothing,
  renderSlotActions: renderNothing,
};

export const PluginRuntimeContext = createContext<PluginRuntime>(emptyRuntime);
