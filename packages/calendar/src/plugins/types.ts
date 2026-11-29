import type { ComponentType } from "react";

import type {
  CalendarEventChange,
  CalendarEventData,
  CalendarEventDelete,
  CalendarEventInput,
  CalendarProps,
  NewCalendarEvent,
  VisibleRange,
} from "../calendar/props";
import type { EventMeta, ViewSettings } from "../types";
import type { PluginCapability } from "./capabilities";
import type { PluginContributes } from "./contribution-types";
import type { StandardIssue, StandardSchemaV1 } from "./standard-schema";
import type { ViewKey } from "./view-key";

export type * from "./contribution-types";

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
  create?: (event: NewCalendarEvent) => Promise<void>;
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
