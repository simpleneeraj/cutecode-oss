import type { Icon } from "@solar-icons/react/lib/types";
import type { ReactNode } from "react";

import type { CalendarEventChange, CalendarEventData, CalendarEventInput, CalendarSlot, VisibleRange } from "../calendar/props";
import type { RepeatFieldProps } from "../parts/quick-event/target";
import type { SecondaryZone } from "../parts/time-grid/gutter-labels";
import type { CalendarStatus } from "../parts/state/status";
import type { CalendarData, CalendarViewProps } from "../parts/time-grid/props";
import type { CalendarExtensions, EventField, EventMeta, IsoDateTime, PlainDate, Recurrence, ViewKind, ViewSettings } from "../types";
import type { PluginContext, PluginEvent, ToolbarPlacement } from "./types";
import type { ViewRangeRule } from "./view-key";

export type SlotComponent<Props> = { render(props: Props): ReactNode }["render"];

export type ContributionLoader<Props> = () => Promise<{ default: SlotComponent<Props> }>;

export type PluginSlotProps<Settings = unknown> = {
  context: PluginContext<Settings>;
};

export type DecorationProps<Settings = unknown, Meta extends EventMeta = EventMeta> = PluginSlotProps<Settings> & {
  event: PluginEvent<Meta>;
};

export type PluginViewNavigation = {
  date: PlainDate;
  onDateChange: (date: PlainDate) => void;
  onViewChange: (view: ViewKind) => void;
  views: ViewKind[];
};

export type PluginViewProps<Settings = unknown> = PluginSlotProps<Settings> & {
  range: VisibleRange;
  events: CalendarEventData[];
  data: CalendarData;
  navigation: PluginViewNavigation;
  settings: ViewSettings;
  status: CalendarStatus;
  now?: IsoDateTime;
  onEventClick: (event: CalendarEventData) => void;
  onEventChange?: (change: CalendarEventChange) => void;
};

export type ViewContribution<Settings = unknown> = {
  id: string;
  label: string;
  icon: Icon;
  range: ViewRangeRule;
  order?: number;
  load: ContributionLoader<PluginViewProps<Settings>>;
};

export type ToolbarContribution<Settings = unknown> = {
  id: string;
  order?: number;
  placement?: ToolbarPlacement;
  load: ContributionLoader<PluginSlotProps<Settings>>;
};

export type PanelContribution<Settings = unknown> = {
  id: string;
  order?: number;
  load: ContributionLoader<PluginSlotProps<Settings>>;
};

export type DecorationContribution<Settings = unknown, Meta extends EventMeta = EventMeta> = {
  id: string;
  order?: number;
  when(event: PluginEvent<Meta>): boolean;
  load: ContributionLoader<DecorationProps<Settings, Meta>>;
};

export type EventActionContribution<Settings = unknown, Meta extends EventMeta = EventMeta> = {
  id: string;
  label: string;
  icon?: Icon;
  order?: number;
  when?(event: PluginEvent<Meta>): boolean;
  run(event: PluginEvent<Meta>, context: PluginContext<Settings>): void;
};

export type SlotActionContribution<Settings = unknown> = {
  id: string;
  label: string;
  icon?: Icon;
  order?: number;
  run(slot: CalendarSlot, context: PluginContext<Settings>): void;
};

export type PluginActions<Settings = unknown, Meta extends EventMeta = EventMeta> = {
  event?: EventActionContribution<Settings, Meta>[];
  slot?: SlotActionContribution<Settings>[];
};

export type PluginCommand<Settings = unknown> = {
  id: string;
  label: string;
  keys: string[];
  order?: number;
  run(context: PluginContext<Settings>): void;
};

export type PluginEditorField = EventField & {
  order?: number;
};

export type SourceRequest = {
  signal: AbortSignal;
};

export type PluginSource<Settings = unknown> = {
  id: string;
  readOnly?: boolean;
  calendar?: string;
  fetch(
    range: VisibleRange,
    request: SourceRequest,
    context: PluginContext<Settings>,
  ): CalendarEventInput[] | Promise<CalendarEventInput[]>;
};

export type PluginMessages = Record<string, Record<string, string>>;

export type RuleText = {
  parse(text: string): Recurrence | undefined;
  format(recurrence: Recurrence): string;
};

export type PluginEngine = Pick<CalendarExtensions, "expand" | "applyChange" | "constraints" | "columns"> & {
  secondaryZone?: SecondaryZone;
  secondaryZoneOf?: (timeZone: string) => SecondaryZone;
  rule?: RuleText;
  repeatField?: ContributionLoader<RepeatFieldProps>;
  dayView?: ContributionLoader<CalendarViewProps>;
};

export type PluginContributes<Settings = unknown, Meta extends EventMeta = EventMeta> = {
  views?: ViewContribution<Settings>[];
  toolbar?: ToolbarContribution<Settings>[];
  panel?: PanelContribution<Settings>[];
  eventDecorations?: DecorationContribution<Settings, Meta>[];
  actions?: PluginActions<Settings, Meta>;
  commands?: PluginCommand<Settings>[];
  editorFields?: PluginEditorField[];
  sources?: PluginSource<Settings>[];
  messages?: PluginMessages;
  engine?: PluginEngine;
};
