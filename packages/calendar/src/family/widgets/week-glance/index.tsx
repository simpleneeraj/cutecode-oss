"use client";

import type { CalendarData } from "../../../parts/time-grid/props";
import type { ViewSettings } from "../../../types";
import { EventLine } from "../shared/event-line";
import { lineOf, startWithPlace, tomorrowLine, widgetCopy, type WidgetDay } from "../shared/model";
import { WidgetSize, type WidgetProps } from "../shared/props";
import { WidgetShell } from "../shared/shell";
import { useWidgetDay } from "../shared/use-widget-day";
import { weekGlance } from "./model";
import { weekGlanceStyles } from "./style";
import { WeekDay } from "./week-day";

type WeekGlanceBodyProps = {
  day: WidgetDay;
  data: CalendarData;
  settings: ViewSettings;
};

const placeholderLineIds = ["first"];

const styles = weekGlanceStyles();

function NextLine({ day, data, settings }: WeekGlanceBodyProps) {
  const [next] = day.upcoming;
  if (next !== undefined) {
    return <EventLine line={lineOf(next, data, startWithPlace(next, settings))} />;
  }
  return day.tomorrow && <EventLine line={tomorrowLine(day.tomorrow, data, settings)} />;
}

function WeekGlanceBody(props: WeekGlanceBodyProps) {
  const glance = weekGlance(props.data, props.day.today, props.settings);
  const hasEvents = glance.total > 0;

  return (
    <div className={styles.root()}>
      <div className={styles.head()}>
        <div className={styles.titles()}>
          <strong className={styles.title()}>{widgetCopy.thisWeek}</strong>
          <span className={styles.range()}>{glance.range}</span>
        </div>
        <span className={styles.total()}>{hasEvents ? widgetCopy.events(glance.total) : widgetCopy.freeWeek}</span>
      </div>
      <ol className={styles.days()}>
        {glance.days.map((day) => (
          <WeekDay key={day.date} day={day} settings={props.settings} />
        ))}
      </ol>
      <NextLine {...props} />
    </div>
  );
}

function WeekGlanceWidget(props: WidgetProps) {
  const view = useWidgetDay(props);

  return (
    <WidgetShell placeholderLineIds={placeholderLineIds} size={WidgetSize.Medium} view={view}>
      {(day) => <WeekGlanceBody data={props.data} day={day} settings={view.settings} />}
    </WidgetShell>
  );
}

export { WeekGlanceWidget };
export type { WidgetOptions, WidgetProps } from "../shared/props";
