"use client";

import { motion as motionTokens } from "@cutecode/ui/tokens/motion";
import { motion, useReducedMotion } from "motion/react";
import { useId } from "react";

import type { StripDay } from "../../family/week-strip/model";
import { useWeekStrip } from "../../family/week-strip/use-strip";
import { formatDayLabel, formatPlainDate } from "../../locale";
import type { DateCellFocus } from "../../parts/date-grid/use-date-grid-focus";
import type { TimeGridOptions } from "../../parts/time-grid/props";
import { addDays } from "../../time";
import type { DateRange, PlainDate, ViewSettings } from "../../types";
import { dayCopy } from "./model";
import { dayDotStyles, dayStripStyles } from "./style";

type DayStripProps = {
  date: PlainDate;
  options: TimeGridOptions;
  countsIn: (dates: DateRange) => Map<PlainDate, number>;
  onSelect: (date: PlainDate) => void;
};

type StripContext = {
  thumbId: string;
  settings: ViewSettings;
  onSelect: (date: PlainDate) => void;
};

type StripPillProps = {
  day: StripDay;
  count: number;
  focus: DateCellFocus;
  strip: StripContext;
};

const dotSlots = [1, 2, 3];

const dayDot = dayDotStyles();

const instant = { duration: 0 };

function pillLabel(day: StripDay, count: number, settings: ViewSettings): string {
  const label = formatDayLabel(day.date, settings);
  return count === 0 ? label : `${label}, ${dayCopy.events(count)}`;
}

function StripPill({ day, count, focus, strip }: StripPillProps) {
  const reduceMotion = useReducedMotion() ?? false;
  const styles = dayStripStyles({ isSelected: day.selected, isToday: day.today, isWeekend: day.weekend });

  return (
    <div aria-selected={day.selected} className={styles.cell()} role="gridcell">
      <button
        {...focus}
        aria-current={day.today ? "date" : undefined}
        aria-label={pillLabel(day, count, strip.settings)}
        className={styles.pill()}
        onClick={() => strip.onSelect(day.date)}
        type="button"
      >
        {day.selected && (
          <motion.span
            aria-hidden="true"
            className={styles.thumb()}
            layoutId={strip.thumbId}
            transition={reduceMotion ? instant : motionTokens.springSnappy}
          />
        )}
        <span aria-hidden="true" className={styles.weekday()}>
          {formatPlainDate(day.date, strip.settings, { weekday: "short" })}
        </span>
        <span aria-hidden="true" className={styles.number()}>
          {formatPlainDate(day.date, strip.settings, { day: "numeric" })}
        </span>
        <span aria-hidden="true" className={styles.dots()}>
          {dotSlots
            .filter((slot) => count >= slot)
            .map((slot) => (
              <span key={slot} className={dayDot} />
            ))}
        </span>
      </button>
    </div>
  );
}

function DayStrip({ date, options, countsIn, onSelect }: DayStripProps) {
  const thumbId = useId();
  const { settings, days, focus } = useWeekStrip({ value: date, options, isPastLocked: false });
  const { gridRef, onKeyDown, cellFocus } = focus;
  const first = days[0]?.date ?? date;
  const counts = countsIn({ start: first, end: addDays(first, days.length) });
  const styles = dayStripStyles();
  const strip = { thumbId, settings, onSelect };

  return (
    <div
      ref={gridRef}
      aria-label={dayCopy.strip}
      className={styles.root()}
      data-slot="day-strip"
      onKeyDown={onKeyDown}
      role="grid"
    >
      <div className={styles.row()} role="row">
        {days.map((day) => (
          <StripPill
            key={day.date}
            count={counts.get(day.date) ?? 0}
            day={day}
            focus={cellFocus(day.date)}
            strip={strip}
          />
        ))}
      </div>
    </div>
  );
}

export { DayStrip };
