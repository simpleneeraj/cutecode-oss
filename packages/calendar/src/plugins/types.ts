import type { Icon } from "@solar-icons/react/lib/types";
import type { ComponentType, ReactNode } from "react";

import type {
  CalendarEventChange,
  CalendarEventData,
  CalendarEventDelete,
  CalendarEventInput,
  CalendarProps,
  CalendarSlot,
  NewCalendarEvent,
  VisibleRange,
} from "../calendar/props";
import type { RepeatFieldProps } from "../parts/quick-event/target";
import type { SecondaryZone } from "../parts/time-grid/gutter-labels";
import type { CalendarStatus } from "../parts/state/status";
import type { CalendarData, CalendarViewProps } from "../parts/time-grid/props";
import type { CalendarExtensions, EventField, EventMeta, PlainDate, Recurrence, ViewKind, ViewSettings } from "../types";
import type { PluginCapability } from "./capabilities";
import type { StandardIssue, StandardSchemaV1 } from "./standard-schema";
import type { ViewKey, ViewRangeRule } from "./view-key";

export type PluginId = string;

export enum ContributionKind {
  View = "view",
  Toolbar = "toolbar",
  Panel = "panel",
  Decoration = "decoration",
  EventAction = "eventAction",
  SlotAction = "slotAction",
  Command = "command",
  EditorField = "editorField",
  Source = "source",
  Engine = "engine",
}

export enum ToolbarPlacement {
  Inline = "inline",
  Below = "below",
}

export enum PluginToastKind {
  Info = "info",
  Success = "success",
  Warning = "warning",
  Error = "error",
}

export type PluginRequires = {
  calendar?: string;
  plugins?: PluginId[];
};

export type PluginManifest = {
  id: PluginId;
  name: string;
  version: string;
  apiVersion: number;
  requires?: PluginRequires;
  conflicts?: PluginId[];
  capabilities: PluginCapability[];
};

export type EmptySettings = Record<never, never>;

export type PluginSettings<Settings> = {
  schema: StandardSchemaV1<unknown, Settings>;
  defaults: Settings;
};

export type PluginEvent<Meta extends EventMeta = EventMeta> = Omit<CalendarEventInput, "meta"> & {
  meta?: Partial<Meta>;
};

export type SlotComponent<Props> = { render(props: Props): ReactNode }["render"];

export type ContributionLoader<Props> = () => Promise<{ default: SlotComponent<Props> }>;

export type PluginEventMap = {
  rangeChange: VisibleRange;
  viewChange: ViewKey;
  eventSelect: CalendarEventData | null;
  localeChange: string;
};

export type PluginEventName = keyof PluginEventMap;

export type PluginListener<Name extends PluginEventName> = (payload: PluginEventMap[Name]) => void;

export type PluginToast = {
  title: string;
  description?: string;
  kind?: PluginToastKind;
};

export type PluginStorage = {
  get: (key: string) => string | null;
  set: (key: string, value: string) => void;
  remove: (key: string) => void;
};

export type PluginEvents = {
  list?: () => CalendarEventInput[];
  update?: (change: CalendarEventChange) => void;
  create?: (event: NewCalendarEvent) => void;
  remove?: (deletion: CalendarEventDelete) => void;
};

export type MessageValues = Record<string, string | number>;

export type PluginContext<Settings = unknown> = {
  readonly pluginId: PluginId;
  readonly range: VisibleRange | null;
  readonly settings: Settings;
  readonly selectedEvent: CalendarEventData | null;
  readonly locale: string;
  readonly viewSettings: ViewSettings;
  readonly t: (key: string, values?: MessageValues) => string;
  readonly announce: (text: string) => void;
  readonly toast: (toast: PluginToast) => void;
  readonly on: <Name extends PluginEventName>(name: Name, listener: PluginListener<Name>) => () => void;
  readonly off: <Name extends PluginEventName>(name: Name, listener: PluginListener<Name>) => void;
  readonly storage?: PluginStorage;
  readonly events?: PluginEvents;
  readonly fetch?: (input: string, init?: RequestInit) => Promise<Response>;
};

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

export type ChangeVerdict = {
  allow: boolean;
  reason?: string;
};

export type PluginHooks<Settings = unknown> = {
  beforeChange?(change: CalendarEventChange, context: PluginContext<Settings>): ChangeVerdict | Promise<ChangeVerdict>;
  afterChange?(change: CalendarEventChange, context: PluginContext<Settings>): void;
  onRangeLoad?(range: VisibleRange, context: PluginContext<Settings>): void;
};

export type PluginCleanup = () => void;

export type PluginDefinition<Settings = EmptySettings, Meta extends EventMeta = EventMeta> = {
  manifest: PluginManifest;
  settings?: PluginSettings<Settings>;
  setup?(context: PluginContext<Settings>): PluginCleanup | undefined;
  contributes?: PluginContributes<Settings, Meta>;
  hooks?: PluginHooks<Settings>;
};

export type PluginHostProps = {
  props: CalendarProps;
  View: ComponentType<CalendarProps>;
};

export type PluginHost = {
  Calendar: ComponentType<PluginHostProps>;
};

export type CalendarPlugin<Settings = unknown, Meta extends EventMeta = EventMeta> = {
  manifest: PluginManifest;
  settings: Settings;
  settingsIssues: readonly StandardIssue[];
  contributes: PluginContributes<Settings, Meta>;
  hooks: PluginHooks<Settings>;
  setup?(context: PluginContext<Settings>): PluginCleanup | undefined;
  host: PluginHost;
};

export type ActivePlugin = {
  plugin: CalendarPlugin;
  context: PluginContext;
  contributes: PluginContributes;
  capabilities: ReadonlySet<PluginCapability>;
};
