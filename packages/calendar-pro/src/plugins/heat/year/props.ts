import type { CalendarData, CalendarNavigation } from "@cutecode/calendar/plugins";
import type { SettingsInput } from "@cutecode/calendar/locale";
import type { IsoDateTime } from "@cutecode/calendar/types";

export type YearOptions = SettingsInput & {
  now?: IsoDateTime;
};

export type YearViewProps = {
  data: CalendarData;
  navigation: CalendarNavigation;
  options: YearOptions;
  isSettled: boolean;
};
