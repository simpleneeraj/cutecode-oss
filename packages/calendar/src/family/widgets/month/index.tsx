"use client";

import { formatPlainDate } from "../../../locale";
import type { CalendarData } from "../../../parts/time-grid/props";
import type { ViewSettings } from "../../../types";
import type { WidgetDay } from "../shared/model";
import { monthGlance } from "../shared/month-glance";
import { WidgetSize, type WidgetProps } from "../shared/props";
import { WidgetShell } from "../shared/shell";
import { useWidgetDay } from "../shared/use-widget-day";
import { monthDayStyles, monthWidgetStyles } from "./style";

type MonthBodyProps = {
  day: WidgetDay;
  data: CalendarData;
  settings: ViewSettings;
};

const placeholderLineIds = ["first", "second", "third"];

const styles = monthWidgetStyles();

function MonthBody({ day, data, settings }: MonthBodyProps) {
  const weeks = monthGlance(data, day.today, settings).filter((week) => week.some((cell) => cell.inMonth));

  return (
    <div className={styles.root()}>
      <strong className={styles.title()}>{formatPlainDate(day.today, settings, { month: "long" })}</strong>
      <div aria-hidden="true" className={styles.grid()}>
        <div className={styles.row()}>
          {weeks[0]?.map((cell) => (
            <span key={cell.date} className={styles.weekday()}>
              {formatPlainDate(cell.date, settings, { weekday: "narrow" })}
            </span>
          ))}
        </div>
        {weeks.map((week) => (
          <div key={week[0]?.date} className={styles.row()}>
            {week.map((cell) => (
              <span
                key={cell.date}
                className={monthDayStyles({ inMonth: cell.inMonth, past: cell.past, today: cell.today })}
              >
                {cell.label}
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

function MonthWidget(props: WidgetProps) {
  const view = useWidgetDay(props);

  return (
    <WidgetShell placeholderLineIds={placeholderLineIds} size={WidgetSize.Small} view={view}>
      {(day) => <MonthBody data={props.data} day={day} settings={view.settings} />}
    </WidgetShell>
  );
}

export { MonthWidget };
export type { WidgetOptions, WidgetProps } from "../shared/props";
