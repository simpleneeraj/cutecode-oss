import { calendarViewVariants } from "@cutecode/calendar/calendar/example-variants";
import { compactMonthVariants } from "@cutecode/calendar/compact-month/example-variants";
import { datePickerVariants } from "@cutecode/calendar/date-picker/example-variants";
import { deskVariants } from "@cutecode/calendar/desk/example-variants";
import { moneyVariants } from "@cutecode/calendar/money/example-variants";
import { calendarStatesVariants } from "@cutecode/calendar/parts/state/example-variants";
import { rangePickerVariants } from "@cutecode/calendar/range-picker/example-variants";
import { taskAgendaVariants } from "@cutecode/calendar/task-agenda/example-variants";
import { weekStripVariants } from "@cutecode/calendar/week-strip/example-variants";
import { widgetVariants } from "@cutecode/calendar/widgets/example-variants";
import { holidaysVariants } from "@cutecode/calendar/plugins/holidays/example-variants";
import { icsVariants } from "@cutecode/calendar/plugins/ics/example-variants";
import { heatVariants } from "@cutecode/calendar-pro/plugins/heat/example-variants";
import { timeZonesVariants } from "@cutecode/calendar-pro/plugins/time-zones/example-variants";

import { dataVariants } from "../data-examples/live/example-variants";
import { weatherVariants } from "../plugin-examples/weather/example-variants";

import { ExampleId } from "./example-id";

export type ExampleVariant = {
  value: string;
  label: string;
};

const exampleVariants: Partial<Record<ExampleId, ExampleVariant[]>> = {
  [ExampleId.CalendarViews]: calendarViewVariants,
  [ExampleId.States]: calendarStatesVariants,
  [ExampleId.CompactMonth]: compactMonthVariants,
  [ExampleId.WeekStrip]: weekStripVariants,
  [ExampleId.DatePicker]: datePickerVariants,
  [ExampleId.RangePicker]: rangePickerVariants,
  [ExampleId.Desk]: deskVariants,
  [ExampleId.WidgetSmall]: widgetVariants,
  [ExampleId.WidgetMedium]: widgetVariants,
  [ExampleId.WidgetMediumNotch]: widgetVariants,
  [ExampleId.WidgetLarge]: widgetVariants,
  [ExampleId.WidgetWall]: widgetVariants,
  [ExampleId.WidgetDate]: widgetVariants,
  [ExampleId.WidgetMonth]: widgetVariants,
  [ExampleId.WidgetUpNext]: widgetVariants,
  [ExampleId.WidgetCountdown]: widgetVariants,
  [ExampleId.WidgetWeekGlance]: widgetVariants,
  [ExampleId.TaskAgenda]: taskAgendaVariants,
  [ExampleId.Money]: moneyVariants,
  [ExampleId.PluginHeat]: heatVariants,
  [ExampleId.PluginHolidays]: holidaysVariants,
  [ExampleId.PluginIcs]: icsVariants,
  [ExampleId.PluginTimeZones]: timeZonesVariants,
  [ExampleId.PluginWeather]: weatherVariants,
  [ExampleId.DataSwr]: dataVariants,
  [ExampleId.DataFetch]: dataVariants,
  [ExampleId.DataNextjs]: dataVariants,
};

export function variantsOf(id: ExampleId): ExampleVariant[] {
  return exampleVariants[id] ?? [];
}

export function findVariant(id: ExampleId, wanted: string | undefined): string | undefined {
  const variants = variantsOf(id);
  const match = variants.find((variant) => variant.value === wanted);
  return (match ?? variants.at(0))?.value;
}

export function previewHref(id: ExampleId, variant: string | undefined): string {
  const isPlain = variant === undefined;
  if (isPlain) {
    return `/preview/${id}`;
  }
  return `/preview/${id}?${new URLSearchParams({ variant })}`;
}
