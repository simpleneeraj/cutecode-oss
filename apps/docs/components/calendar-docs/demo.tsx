import { readFile } from "node:fs/promises";
import path from "node:path";

import { CodeBlockTab, CodeBlockTabs, CodeBlockTabsList, CodeBlockTabsTrigger } from "fumadocs-ui/components/codeblock";

import { CodeLanguage, highlightCode } from "@/components/docs-mdx/highlight-code";

import { ExampleId, SourceExampleId, type FrameWidth } from "./example-id";
import { PreviewCard } from "./preview-card";

type CalendarDemoProps = {
  id: ExampleId;
  canResize?: boolean;
  startWidth?: FrameWidth;
};

type SourceFile = {
  file: string;
  title: string;
};

type ExampleSourceProps = {
  id: SourceExampleId;
};

const dataExamples = "../apps/docs/components/data-examples";

const eventsClientSource = {
  file: `${dataExamples}/live/events-client.ts`,
  title: "data-examples/live/events-client.ts",
};

const exampleSources: Record<ExampleId | SourceExampleId, SourceFile[]> = {
  [ExampleId.Calendar]: [{ file: "calendar/src/calendar/example.tsx", title: "@cutecode/calendar/calendar/example" }],
  [ExampleId.CalendarControlled]: [
    { file: "calendar/src/calendar/example.tsx", title: "@cutecode/calendar/calendar/example" },
  ],
  [ExampleId.CalendarViews]: [
    { file: "calendar/src/calendar/example.tsx", title: "@cutecode/calendar/calendar/example" },
  ],
  [ExampleId.CalendarEditor]: [
    { file: "calendar/src/calendar/example.tsx", title: "@cutecode/calendar/calendar/example" },
  ],
  [ExampleId.CalendarSidebar]: [
    { file: "calendar/src/calendar/example.tsx", title: "@cutecode/calendar/calendar/example" },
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
  [ExampleId.Desk]: [{ file: "calendar/src/family/desk/example.tsx", title: "@cutecode/calendar/desk/example" }],
  [ExampleId.WidgetSmall]: [
    { file: "calendar/src/family/widgets/small/example.tsx", title: "@cutecode/calendar/widgets/small/example" },
    { file: "calendar/src/family/widgets/shared/example.tsx", title: "demo helper: family/widgets/shared/example.tsx" },
  ],
  [ExampleId.WidgetMedium]: [
    { file: "calendar/src/family/widgets/medium/example.tsx", title: "@cutecode/calendar/widgets/medium/example" },
    { file: "calendar/src/family/widgets/shared/example.tsx", title: "demo helper: family/widgets/shared/example.tsx" },
  ],
  [ExampleId.WidgetMediumNotch]: [
    {
      file: "calendar/src/family/widgets/medium-notch/example.tsx",
      title: "@cutecode/calendar/widgets/medium-notch/example",
    },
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
    {
      file: "calendar/src/family/widgets/countdown/example.tsx",
      title: "@cutecode/calendar/widgets/countdown/example",
    },
    { file: "calendar/src/family/widgets/shared/example.tsx", title: "demo helper: family/widgets/shared/example.tsx" },
  ],
  [ExampleId.WidgetWeekGlance]: [
    {
      file: "calendar/src/family/widgets/week-glance/example.tsx",
      title: "@cutecode/calendar/widgets/week-glance/example",
    },
    { file: "calendar/src/family/widgets/shared/example.tsx", title: "demo helper: family/widgets/shared/example.tsx" },
  ],
  [ExampleId.TaskAgenda]: [
    { file: "calendar/src/family/task-agenda/example.tsx", title: "@cutecode/calendar/task-agenda/example" },
  ],
  [ExampleId.Money]: [{ file: "calendar/src/family/money/example.tsx", title: "@cutecode/calendar/money/example" }],
  [ExampleId.PluginsOverview]: [
    { file: "../apps/docs/components/plugin-examples/overview-example.tsx", title: "overview-example.tsx" },
  ],
  [ExampleId.PluginTimeZones]: [
    {
      file: "calendar-pro/src/plugins/time-zones/example.tsx",
      title: "@cutecode/calendar-pro/plugins/time-zones/example",
    },
    { file: "calendar-pro/src/plugins/time-zones/index.ts", title: "@cutecode/calendar-pro/plugins/time-zones" },
  ],
  [ExampleId.PluginRepeatRules]: [
    {
      file: "calendar-pro/src/plugins/repeat-rules/example.tsx",
      title: "@cutecode/calendar-pro/plugins/repeat-rules/example",
    },
    { file: "calendar-pro/src/plugins/repeat-rules/index.ts", title: "@cutecode/calendar-pro/plugins/repeat-rules" },
  ],
  [ExampleId.PluginResources]: [
    {
      file: "calendar-pro/src/plugins/resources/example.tsx",
      title: "@cutecode/calendar-pro/plugins/resources/example",
    },
    { file: "calendar-pro/src/plugins/resources/index.ts", title: "@cutecode/calendar-pro/plugins/resources" },
  ],
  [ExampleId.PluginHeat]: [
    { file: "calendar-pro/src/plugins/heat/example.tsx", title: "@cutecode/calendar-pro/plugins/heat/example" },
    { file: "calendar-pro/src/plugins/heat/index.ts", title: "@cutecode/calendar-pro/plugins/heat" },
  ],
  [ExampleId.PluginQuickAdd]: [
    {
      file: "calendar-pro/src/plugins/quick-add/example.tsx",
      title: "@cutecode/calendar-pro/plugins/quick-add/example",
    },
    { file: "calendar-pro/src/plugins/quick-add/index.ts", title: "@cutecode/calendar-pro/plugins/quick-add" },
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
  [ExampleId.DataSwr]: [
    { file: `${dataExamples}/live/swr.tsx`, title: "data-examples/live/swr.tsx" },
    eventsClientSource,
  ],
  [ExampleId.DataFetch]: [
    { file: `${dataExamples}/live/fetch.tsx`, title: "data-examples/live/fetch.tsx" },
    eventsClientSource,
  ],
  [ExampleId.DataNextjs]: [
    { file: `${dataExamples}/live/nextjs/page-example.tsx`, title: "data-examples/live/nextjs/page-example.tsx" },
    { file: `${dataExamples}/live/nextjs/calendar.tsx`, title: "data-examples/live/nextjs/calendar.tsx" },
    { file: `${dataExamples}/live/nextjs/actions.ts`, title: "data-examples/live/nextjs/actions.ts" },
  ],
  [SourceExampleId.DataTanstack]: [
    { file: `${dataExamples}/code-only/tanstack-query.tsx`, title: "data-examples/code-only/tanstack-query.tsx" },
    eventsClientSource,
  ],
  [SourceExampleId.DataReactRouter]: [
    {
      file: `${dataExamples}/code-only/react-router/route.tsx`,
      title: "data-examples/code-only/react-router/route.tsx",
    },
    eventsClientSource,
  ],
  [SourceExampleId.DataTrpc]: [
    { file: `${dataExamples}/code-only/trpc/router.ts`, title: "data-examples/code-only/trpc/router.ts" },
    { file: `${dataExamples}/code-only/trpc/calendar.tsx`, title: "data-examples/code-only/trpc/calendar.tsx" },
  ],
  [SourceExampleId.DataConvex]: [
    { file: `${dataExamples}/code-only/convex/calendar.tsx`, title: "data-examples/code-only/convex/calendar.tsx" },
    {
      file: `${dataExamples}/code-only/convex/generated-api.ts`,
      title: "data-examples/code-only/convex/generated-api.ts",
    },
  ],
  [SourceExampleId.DataSupabase]: [
    { file: `${dataExamples}/code-only/supabase.tsx`, title: "data-examples/code-only/supabase.tsx" },
  ],
  [SourceExampleId.DataGoogle]: [
    { file: `${dataExamples}/code-only/google-calendar.tsx`, title: "data-examples/code-only/google-calendar.tsx" },
  ],
};

const packagesRoot = path.join(process.cwd(), "../../packages");

function highlightFile(file: string, title?: string) {
  return readFile(path.join(packagesRoot, file), "utf8").then((code) =>
    highlightCode({ code, language: CodeLanguage.Tsx, title }),
  );
}

async function renderSources(files: SourceFile[]) {
  const [only] = files;
  if (files.length === 1 && only !== undefined) {
    return highlightFile(only.file, only.title);
  }
  const blocks = await Promise.all(files.map((source) => highlightFile(source.file)));
  const names = files.map((source) => path.basename(source.title));
  return (
    <CodeBlockTabs defaultValue={names[0]}>
      <CodeBlockTabsList>
        {names.map((name) => (
          <CodeBlockTabsTrigger key={name} value={name}>
            {name}
          </CodeBlockTabsTrigger>
        ))}
      </CodeBlockTabsList>
      {blocks.map((block, index) => (
        <CodeBlockTab key={names[index]} value={names[index] ?? ""}>
          {block}
        </CodeBlockTab>
      ))}
    </CodeBlockTabs>
  );
}

export async function CalendarDemo({ id, canResize, startWidth }: CalendarDemoProps) {
  const code = await renderSources(exampleSources[id]);

  return <PreviewCard canResize={canResize} code={code} id={id} startWidth={startWidth} />;
}

export function ExampleSource({ id }: ExampleSourceProps) {
  return renderSources(exampleSources[id]);
}
