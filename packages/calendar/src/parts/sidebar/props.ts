import type { SettingsInput } from "../../locale";
import type { EventOccurrence, IsoDateTime } from "../../types";
import type { CalendarStatus } from "../state/status";
import type { CalendarData, CalendarNavigation } from "../time-grid/props";

export type CalendarVisibility = {
  onVisibilityChange: (calendarId: string, visible: boolean) => void;
};

export type SidebarOptions = SettingsInput & {
  viewerId?: string;
  now?: IsoDateTime;
};

export type SidebarData = CalendarData & {
  status?: CalendarStatus;
};

export type CalendarSidebarProps = {
  data: SidebarData;
  navigation: Pick<CalendarNavigation, "date" | "onDateChange">;
  visibility: CalendarVisibility;
  options: SidebarOptions;
  onEventOpen: (occurrence: EventOccurrence, anchor?: HTMLElement | null) => void;
};
