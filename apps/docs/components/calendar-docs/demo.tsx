import { readFile } from "node:fs/promises";
import path from "node:path";

import { highlight } from "fumadocs-core/highlight";
import { Fragment } from "react";

import { DocsCodeBlock } from "@/components/docs-mdx/code-block";

import { ExampleId, type FrameWidth } from "./example-id";
import { PreviewCard } from "./preview-card";

type CalendarDemoProps = {
  id: ExampleId;
  canResize?: boolean;
  startWidth?: FrameWidth;
};

type ExampleSource = {
  file: string;
  title: string;
};

const exampleSources: Record<ExampleId, ExampleSource[]> = {
  [ExampleId.Calendar]: [{ file: "calendar/src/calendar/example.tsx", title: "@cutecode/calendar/calendar/example" }],
  [ExampleId.CalendarControlled]: [{ file: "calendar/src/calendar/example.tsx", title: "@cutecode/calendar/calendar/example" }],
  [ExampleId.Week]: [
    { file: "calendar/src/views/week/example.tsx", title: "@cutecode/calendar/week/example" },
    { file: "calendar/src/parts/time-grid/example.tsx", title: "demo helper: parts/time-grid/example.tsx" },
  ],
  [ExampleId.Day]: [
    { file: "calendar/src/views/day/example.tsx", title: "@cutecode/calendar/day/example" },
    { file: "calendar/src/parts/time-grid/example.tsx", title: "demo helper: parts/time-grid/example.tsx" },
  ],
  [ExampleId.Month]: [
    { file: "calendar/src/views/month/example.tsx", title: "@cutecode/calendar/month/example" },
  ],
  [ExampleId.Agenda]: [
    { file: "calendar/src/views/agenda/example.tsx", title: "@cutecode/calendar/agenda/example" },
  ],
  [ExampleId.Sidebar]: [
    { file: "calendar/src/views/sidebar/example.tsx", title: "@cutecode/calendar/sidebar/example" },
  ],
  [ExampleId.Phone]: [
    { file: "calendar/src/views/phone/example.tsx", title: "@cutecode/calendar/phone/example" },
  ],
  [ExampleId.Tablet]: [
    { file: "calendar/src/views/tablet/example.tsx", title: "@cutecode/calendar/tablet/example" },
  ],
  [ExampleId.QuickEvent]: [
    { file: "calendar/src/parts/quick-event/example.tsx", title: "@cutecode/calendar/quick-event/example" },
  ],
  [ExampleId.States]: [
    { file: "calendar/src/parts/state/example.tsx", title: "@cutecode/calendar/parts/state/example" },
  ],
  [ExampleId.CompactMonth]: [
    { file: "calendar/src/family/compact-month/example.tsx", title: "@cutecode/calendar/compact-month/example" },
  ],
  [ExampleId.WeekStrip]: [
    { file: "calendar/src/family/week-strip/example.tsx", title: "@cutecode/calendar/week-strip/example" },
  ],
  [ExampleId.DatePicker]: [
    { file: "calendar/src/family/date-picker/example.tsx", title: "@cutecode/calendar/date-picker/example" },
  ],
  [ExampleId.RangePicker]: [
    { file: "calendar/src/family/range-picker/example.tsx", title: "@cutecode/calendar/range-picker/example" },
  ],
  [ExampleId.Desk]: [
    { file: "calendar/src/family/desk/example.tsx", title: "@cutecode/calendar/desk/example" },
  ],
  [ExampleId.WidgetSmall]: [
    { file: "calendar/src/family/widgets/small/example.tsx", title: "@cutecode/calendar/widgets/small/example" },
    { file: "calendar/src/family/widgets/shared/example.tsx", title: "demo helper: family/widgets/shared/example.tsx" },
  ],
  [ExampleId.WidgetMedium]: [
    { file: "calendar/src/family/widgets/medium/example.tsx", title: "@cutecode/calendar/widgets/medium/example" },
    { file: "calendar/src/family/widgets/shared/example.tsx", title: "demo helper: family/widgets/shared/example.tsx" },
  ],
  [ExampleId.WidgetMediumNotch]: [
    { file: "calendar/src/family/widgets/medium-notch/example.tsx", title: "@cutecode/calendar/widgets/medium-notch/example" },
    { file: "calendar/src/family/widgets/shared/example.tsx", title: "demo helper: family/widgets/shared/example.tsx" },
  ],
  [ExampleId.WidgetLarge]: [
    { file: "calendar/src/family/widgets/large/example.tsx", title: "@cutecode/calendar/widgets/large/example" },
    { file: "calendar/src/family/widgets/shared/example.tsx", title: "demo helper: family/widgets/shared/example.tsx" },
  ],
  [ExampleId.WidgetWall]: [
    { file: "calendar/src/family/widgets/wall/example.tsx", title: "@cutecode/calendar/widgets/wall/example" },
    { file: "calendar/src/family/widgets/shared/example.tsx", title: "demo helper: family/widgets/shared/example.tsx" },
  ],
  [ExampleId.WidgetDate]: [
    { file: "calendar/src/family/widgets/date/example.tsx", title: "@cutecode/calendar/widgets/date/example" },
    { file: "calendar/src/family/widgets/shared/example.tsx", title: "demo helper: family/widgets/shared/example.tsx" },
  ],
  [ExampleId.WidgetMonth]: [
    { file: "calendar/src/family/widgets/month/example.tsx", title: "@cutecode/calendar/widgets/month/example" },
    { file: "calendar/src/family/widgets/shared/example.tsx", title: "demo helper: family/widgets/shared/example.tsx" },
  ],
  [ExampleId.WidgetUpNext]: [
    { file: "calendar/src/family/widgets/up-next/example.tsx", title: "@cutecode/calendar/widgets/up-next/example" },
    { file: "calendar/src/family/widgets/shared/example.tsx", title: "demo helper: family/widgets/shared/example.tsx" },
  ],
  [ExampleId.WidgetCountdown]: [
    { file: "calendar/src/family/widgets/countdown/example.tsx", title: "@cutecode/calendar/widgets/countdown/example" },
    { file: "calendar/src/family/widgets/shared/example.tsx", title: "demo helper: family/widgets/shared/example.tsx" },
  ],
  [ExampleId.WidgetWeekGlance]: [
    { file: "calendar/src/family/widgets/week-glance/example.tsx", title: "@cutecode/calendar/widgets/week-glance/example" },
    { file: "calendar/src/family/widgets/shared/example.tsx", title: "demo helper: family/widgets/shared/example.tsx" },
  ],
  [ExampleId.TaskAgenda]: [
    { file: "calendar/src/family/task-agenda/example.tsx", title: "@cutecode/calendar/task-agenda/example" },
  ],
  [ExampleId.Money]: [
    { file: "calendar/src/family/money/example.tsx", title: "@cutecode/calendar/money/example" },
  ],
  [ExampleId.ResourcesDay]: [
    { file: "calendar-pro/src/views/resources-day/example.tsx", title: "@cutecode/calendar-pro/resources-day/example" },
  ],
  [ExampleId.Year]: [
    { file: "calendar-pro/src/views/year/example.tsx", title: "@cutecode/calendar-pro/year/example" },
  ],
  [ExampleId.HeatMonth]: [
    { file: "calendar-pro/src/views/heat-month/example.tsx", title: "@cutecode/calendar-pro/heat-month/example" },
  ],
  [ExampleId.QuickAdd]: [
    { file: "calendar-pro/src/parts/quick-add-field/example.tsx", title: "@cutecode/calendar-pro/quick-add-field/example" },
  ],
  [ExampleId.ZoneColumn]: [
    { file: "calendar-pro/src/parts/zone-column/example.tsx", title: "@cutecode/calendar-pro/zone-column/example" },
  ],
  [ExampleId.ZoneBanner]: [
    { file: "calendar-pro/src/parts/zone-banner/example.tsx", title: "@cutecode/calendar-pro/zone-banner/example" },
  ],
  [ExampleId.Recurring]: [
    { file: "calendar-pro/src/views/recurring/example.tsx", title: "@cutecode/calendar-pro/recurring/example" },
  ],
  [ExampleId.PluginsOverview]: [
    { file: "../apps/docs/components/plugin-examples/overview-example.tsx", title: "overview-example.tsx" },
  ],
  [ExampleId.PluginTimeZones]: [
    { file: "calendar-pro/src/plugins/time-zones/example.tsx", title: "@cutecode/calendar-pro/plugins/time-zones/example" },
    { file: "calendar-pro/src/plugins/time-zones/index.ts", title: "@cutecode/calendar-pro/plugins/time-zones" },
  ],
  [ExampleId.PluginRepeatRules]: [
    { file: "calendar-pro/src/plugins/repeat-rules/example.tsx", title: "@cutecode/calendar-pro/plugins/repeat-rules/example" },
    { file: "calendar-pro/src/plugins/repeat-rules/index.ts", title: "@cutecode/calendar-pro/plugins/repeat-rules" },
  ],
  [ExampleId.PluginIcs]: [
    { file: "calendar/src/plugins/ics/example.tsx", title: "@cutecode/calendar/plugins/ics/example" },
    { file: "calendar/src/plugins/ics/index.ts", title: "@cutecode/calendar/plugins/ics" },
  ],
  [ExampleId.PluginHolidays]: [
    { file: "calendar/src/plugins/holidays/example.tsx", title: "@cutecode/calendar/plugins/holidays/example" },
    { file: "calendar/src/plugins/holidays/index.ts", title: "@cutecode/calendar/plugins/holidays" },
  ],
  [ExampleId.PluginWeather]: [
    { file: "../apps/docs/components/plugin-examples/weather/index.ts", title: "weather/index.ts" },
    { file: "../apps/docs/components/plugin-examples/weather/badge.tsx", title: "weather/badge.tsx" },
    { file: "../apps/docs/components/plugin-examples/weather/example.tsx", title: "weather/example.tsx" },
  ],
};

const packagesRoot = path.join(process.cwd(), "../../packages");

async function renderSource({ file, title }: ExampleSource) {
  const code = await readFile(path.join(packagesRoot, file), "utf8");
  const block = await highlight(code.trimEnd(), {
    lang: "tsx",
    themes: { light: "vitesse-light", dark: "vitesse-dark" },
    defaultColor: false,
    meta: { title },
    components: { pre: DocsCodeBlock },
  });
  return <Fragment key={file}>{block}</Fragment>;
}

export async function CalendarDemo({ id, canResize, startWidth }: CalendarDemoProps) {
  const blocks = await Promise.all(exampleSources[id].map(renderSource));

  return <PreviewCard canResize={canResize} code={blocks} id={id} startWidth={startWidth} />;
}
