"use client";

import { compactMonthVariants } from "@cutecode/calendar/compact-month/example-variants";
import { datePickerVariants } from "@cutecode/calendar/date-picker/example-variants";
import { deskVariants } from "@cutecode/calendar/desk/example-variants";
import { moneyVariants } from "@cutecode/calendar/money/example-variants";
import { calendarStatesVariants } from "@cutecode/calendar/parts/state/example-variants";
import { rangePickerVariants } from "@cutecode/calendar/range-picker/example-variants";
import { taskAgendaVariants } from "@cutecode/calendar/task-agenda/example-variants";
import { weekStripVariants } from "@cutecode/calendar/week-strip/example-variants";
import { widgetVariants } from "@cutecode/calendar/widgets/example-variants";
import { heatMonthVariants } from "@cutecode/calendar-pro/heat-month/example-variants";
import { holidaysVariants } from "@cutecode/calendar/plugins/holidays/example-variants";
import { icsVariants } from "@cutecode/calendar/plugins/ics/example-variants";
import { timeZonesVariants } from "@cutecode/calendar-pro/plugins/time-zones/example-variants";
import dynamic from "next/dynamic";
import type { ComponentType, ReactNode } from "react";

import { weatherVariants } from "../plugin-examples/weather/example-variants";
import { ExampleId } from "./example-id";
import { calendarDocsStyles } from "./style";

type ExampleProps = {
  variant?: string;
};

type VariantChoice<Value extends string> = {
  value: Value;
  label: string;
};

type VariantExample<Value extends string> = (props: { variant?: Value }) => ReactNode;

const styles = calendarDocsStyles();

function PreviewSkeleton() {
  return <div aria-busy="true" className={styles.skeleton()} />;
}

function loadExample(importer: () => Promise<ComponentType<ExampleProps>>) {
  return dynamic(importer, { ssr: false, loading: PreviewSkeleton });
}

function withVariant<Value extends string>(Example: VariantExample<Value>, variants: VariantChoice<Value>[]) {
  return function ChosenVariantExample({ variant }: ExampleProps) {
    const chosen = variants.find((candidate) => candidate.value === variant);
    return <Example variant={chosen?.value} />;
  };
}

function loadVariantExample<Value extends string>(
  importer: () => Promise<VariantExample<Value>>,
  variants: VariantChoice<Value>[],
) {
  return loadExample(() => importer().then((Example) => withVariant(Example, variants)));
}

export const examplePreviews: Record<ExampleId, ComponentType<ExampleProps>> = {
  [ExampleId.Calendar]: loadExample(() => import("@cutecode/calendar/calendar/example").then((m) => m.CalendarExample)),
  [ExampleId.CalendarControlled]: loadExample(() =>
    import("@cutecode/calendar/calendar/example").then((m) => m.CalendarControlledExample),
  ),
  [ExampleId.Week]: loadExample(() => import("@cutecode/calendar/week/example").then((m) => m.WeekExample)),
  [ExampleId.Day]: loadExample(() => import("@cutecode/calendar/day/example").then((m) => m.DayExample)),
  [ExampleId.Month]: loadExample(() => import("@cutecode/calendar/month/example").then((m) => m.MonthExample)),
  [ExampleId.Agenda]: loadExample(() => import("@cutecode/calendar/agenda/example").then((m) => m.AgendaExample)),
  [ExampleId.Sidebar]: loadExample(() => import("@cutecode/calendar/sidebar/example").then((m) => m.SidebarExample)),
  [ExampleId.Phone]: loadExample(() => import("@cutecode/calendar/phone/example").then((m) => m.PhoneExample)),
  [ExampleId.Tablet]: loadExample(() => import("@cutecode/calendar/tablet/example").then((m) => m.TabletExample)),
  [ExampleId.QuickEvent]: loadExample(() => import("@cutecode/calendar/quick-event/example").then((m) => m.QuickEventExample)),
  [ExampleId.States]: loadVariantExample(() => import("@cutecode/calendar/parts/state/example").then((m) => m.CalendarStatesExample), calendarStatesVariants),
  [ExampleId.CompactMonth]: loadVariantExample(() => import("@cutecode/calendar/compact-month/example").then((m) => m.CompactMonthExample), compactMonthVariants),
  [ExampleId.WeekStrip]: loadVariantExample(() => import("@cutecode/calendar/week-strip/example").then((m) => m.WeekStripExample), weekStripVariants),
  [ExampleId.DatePicker]: loadVariantExample(() => import("@cutecode/calendar/date-picker/example").then((m) => m.DatePickerExample), datePickerVariants),
  [ExampleId.RangePicker]: loadVariantExample(() => import("@cutecode/calendar/range-picker/example").then((m) => m.RangePickerExample), rangePickerVariants),
  [ExampleId.Desk]: loadVariantExample(() => import("@cutecode/calendar/desk/example").then((m) => m.DeskCalendarExample), deskVariants),
  [ExampleId.WidgetSmall]: loadVariantExample(() => import("@cutecode/calendar/widgets/small/example").then((m) => m.SmallWidgetExample), widgetVariants),
  [ExampleId.WidgetMedium]: loadVariantExample(() => import("@cutecode/calendar/widgets/medium/example").then((m) => m.MediumWidgetExample), widgetVariants),
  [ExampleId.WidgetMediumNotch]: loadVariantExample(() => import("@cutecode/calendar/widgets/medium-notch/example").then((m) => m.MediumNotchWidgetExample), widgetVariants),
  [ExampleId.WidgetLarge]: loadVariantExample(() => import("@cutecode/calendar/widgets/large/example").then((m) => m.LargeWidgetExample), widgetVariants),
  [ExampleId.WidgetWall]: loadVariantExample(() => import("@cutecode/calendar/widgets/wall/example").then((m) => m.WidgetWallExample), widgetVariants),
  [ExampleId.WidgetDate]: loadVariantExample(() => import("@cutecode/calendar/widgets/date/example").then((m) => m.DateWidgetExample), widgetVariants),
  [ExampleId.WidgetMonth]: loadVariantExample(() => import("@cutecode/calendar/widgets/month/example").then((m) => m.MonthWidgetExample), widgetVariants),
  [ExampleId.WidgetUpNext]: loadVariantExample(() => import("@cutecode/calendar/widgets/up-next/example").then((m) => m.UpNextWidgetExample), widgetVariants),
  [ExampleId.WidgetCountdown]: loadVariantExample(() => import("@cutecode/calendar/widgets/countdown/example").then((m) => m.CountdownWidgetExample), widgetVariants),
  [ExampleId.WidgetWeekGlance]: loadVariantExample(() => import("@cutecode/calendar/widgets/week-glance/example").then((m) => m.WeekGlanceWidgetExample), widgetVariants),
  [ExampleId.TaskAgenda]: loadVariantExample(() => import("@cutecode/calendar/task-agenda/example").then((m) => m.TaskAgendaExample), taskAgendaVariants),
  [ExampleId.Money]: loadVariantExample(() => import("@cutecode/calendar/money/example").then((m) => m.MoneyCalendarExample), moneyVariants),
  [ExampleId.ResourcesDay]: loadExample(() => import("@cutecode/calendar-pro/resources-day/example").then((m) => m.ResourcesDayExample)),
  [ExampleId.Year]: loadExample(() => import("@cutecode/calendar-pro/year/example").then((m) => m.YearExample)),
  [ExampleId.HeatMonth]: loadVariantExample(() => import("@cutecode/calendar-pro/heat-month/example").then((m) => m.HeatMonthExample), heatMonthVariants),
  [ExampleId.QuickAdd]: loadExample(() => import("@cutecode/calendar-pro/quick-add-field/example").then((m) => m.QuickAddExample)),
  [ExampleId.ZoneColumn]: loadExample(() => import("@cutecode/calendar-pro/zone-column/example").then((m) => m.ZoneColumnExample)),
  [ExampleId.ZoneBanner]: loadExample(() => import("@cutecode/calendar-pro/zone-banner/example").then((m) => m.ZoneBannerExample)),
  [ExampleId.Recurring]: loadExample(() => import("@cutecode/calendar-pro/recurring/example").then((m) => m.RecurringExample)),
  [ExampleId.PluginsOverview]: loadExample(() => import("../plugin-examples/overview-example").then((m) => m.PluginsOverviewExample)),
  [ExampleId.PluginTimeZones]: loadVariantExample(() => import("@cutecode/calendar-pro/plugins/time-zones/example").then((m) => m.TimeZonesExample), timeZonesVariants),
  [ExampleId.PluginRepeatRules]: loadExample(() => import("@cutecode/calendar-pro/plugins/repeat-rules/example").then((m) => m.RepeatRulesExample)),
  [ExampleId.PluginIcs]: loadVariantExample(() => import("@cutecode/calendar/plugins/ics/example").then((m) => m.IcsExample), icsVariants),
  [ExampleId.PluginHolidays]: loadVariantExample(() => import("@cutecode/calendar/plugins/holidays/example").then((m) => m.HolidaysExample), holidaysVariants),
  [ExampleId.PluginWeather]: loadVariantExample(() => import("../plugin-examples/weather/example").then((m) => m.WeatherExample), weatherVariants),
};

type ExamplePreviewProps = {
  id: ExampleId;
  variant?: string;
};

export function ExamplePreview({ id, variant }: ExamplePreviewProps) {
  const Preview = examplePreviews[id];
  return <Preview key={variant} variant={variant} />;
}
