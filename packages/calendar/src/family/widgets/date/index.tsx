"use client";

import { formatPlainDate } from "../../../locale";
import type { ViewSettings } from "../../../types";
import { dayNumberOf, weekdayOfDate, widgetCopy, type WidgetDay } from "../shared/model";
import { WidgetSize, type WidgetProps } from "../shared/props";
import { WidgetShell } from "../shared/shell";
import { useWidgetDay } from "../shared/use-widget-day";
import { dateWidgetStyles } from "./style";

type DateBodyProps = {
  day: WidgetDay;
  settings: ViewSettings;
};

const placeholderLineIds: string[] = [];

const styles = dateWidgetStyles();

function plannedNote(day: WidgetDay): string {
  const hasPlans = day.plannedCount > 0;
  return hasPlans ? widgetCopy.events(day.plannedCount) : widgetCopy.nothingPlanned;
}

function DateBody({ day, settings }: DateBodyProps) {
  return (
    <div className={styles.root()}>
      <p className={styles.heading()}>
        <span className={styles.weekday()}>{weekdayOfDate(day.today, settings)}</span>
        <span className={styles.month()}>{formatPlainDate(day.today, settings, { month: "long" })}</span>
      </p>
      <b className={styles.number()}>{dayNumberOf(day.today, settings)}</b>
      <span className={styles.footer()}>{plannedNote(day)}</span>
    </div>
  );
}

function DateWidget(props: WidgetProps) {
  const view = useWidgetDay(props);

  return (
    <WidgetShell placeholderLineIds={placeholderLineIds} size={WidgetSize.Small} view={view}>
      {(day) => <DateBody day={day} settings={view.settings} />}
    </WidgetShell>
  );
}

export { DateWidget };
export type { WidgetOptions, WidgetProps } from "../shared/props";
