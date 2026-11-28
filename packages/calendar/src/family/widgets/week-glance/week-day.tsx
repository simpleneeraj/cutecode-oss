import { formatDayLabel, formatPlainDate } from "../../../locale";
import type { ViewSettings } from "../../../types";
import { widgetCopy } from "../shared/model";
import { densityDots, type WeekGlanceDay } from "./model";
import { densityDotStyles, weekDayStyles, weekGlanceStyles } from "./style";

type WeekDayProps = {
  day: WeekGlanceDay;
  settings: ViewSettings;
};

const dotIds = ["first", "second", "third"];

const styles = weekGlanceStyles();

function WeekDay({ day, settings }: WeekDayProps) {
  const dayStyles = weekDayStyles({ past: day.past, today: day.today });
  const filledCount = densityDots[day.level];

  return (
    <li
      aria-current={day.today ? "date" : undefined}
      aria-label={`${formatDayLabel(day.date, settings)}, ${widgetCopy.events(day.count)}`}
      className={dayStyles.root()}
    >
      <span aria-hidden="true" className={styles.weekday()}>
        {formatPlainDate(day.date, settings, { weekday: "narrow" })}
      </span>
      <b aria-hidden="true" className={dayStyles.number()}>
        {formatPlainDate(day.date, settings, { day: "numeric" })}
      </b>
      <span aria-hidden="true" className={styles.dots()}>
        {dotIds.map((id, index) => (
          <span key={id} className={densityDotStyles({ filled: index < filledCount, today: day.today })} />
        ))}
      </span>
    </li>
  );
}

export { WeekDay };
