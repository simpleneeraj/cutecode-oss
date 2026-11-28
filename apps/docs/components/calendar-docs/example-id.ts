export enum ExampleId {
  Calendar = "calendar",
  CalendarControlled = "calendar-controlled",
  Week = "week",
  Day = "day",
  Month = "month",
  Agenda = "agenda",
  Sidebar = "sidebar",
  Phone = "phone",
  Tablet = "tablet",
  QuickEvent = "quick-event",
  States = "states",
  CompactMonth = "compact-month",
  WeekStrip = "week-strip",
  DatePicker = "date-picker",
  RangePicker = "range-picker",
  Desk = "desk",
  WidgetSmall = "widget-small",
  WidgetMedium = "widget-medium",
  WidgetMediumNotch = "widget-medium-notch",
  WidgetLarge = "widget-large",
  WidgetWall = "widget-wall",
  WidgetDate = "widget-date",
  WidgetMonth = "widget-month",
  WidgetUpNext = "widget-up-next",
  WidgetCountdown = "widget-countdown",
  WidgetWeekGlance = "widget-week-glance",
  TaskAgenda = "task-agenda",
  Money = "money",
  ResourcesDay = "resources-day",
  Year = "year",
  HeatMonth = "heat-month",
  QuickAdd = "quick-add",
  ZoneColumn = "zone-column",
  ZoneBanner = "zone-banner",
  Recurring = "recurring",
  PluginsOverview = "plugins-overview",
  PluginTimeZones = "plugin-time-zones",
  PluginRepeatRules = "plugin-repeat-rules",
  PluginIcs = "plugin-ics",
  PluginHolidays = "plugin-holidays",
  PluginWeather = "plugin-weather",
}

export enum FrameWidth {
  Phone = "phone",
  Tablet = "tablet",
  Desktop = "desktop",
}

export enum DemoTab {
  Preview = "preview",
  Code = "code",
}

export enum FullScreenView {
  Closed = "closed",
  Dialog = "dialog",
  Drawer = "drawer",
}

export enum SideButton {
  Mute = "mute",
  VolumeUp = "volumeUp",
  VolumeDown = "volumeDown",
  Power = "power",
  TopPower = "topPower",
  SideVolumeUp = "sideVolumeUp",
  SideVolumeDown = "sideVolumeDown",
}

export enum SignalLevel {
  Low = "low",
  Medium = "medium",
  High = "high",
  Full = "full",
}

export const handheldDensity = "regular";

export type HandheldDevice = FrameWidth.Phone | FrameWidth.Tablet;
