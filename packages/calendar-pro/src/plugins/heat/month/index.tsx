"use client";

import { formatPlainDate } from "@cutecode/calendar/locale";
import { LiveRegion } from "@cutecode/calendar/parts/live-region";
import type { ViewSettings } from "@cutecode/calendar/types";
import { motion as motionTokens } from "@cutecode/ui/tokens/motion";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

import { HeatLevel } from "../../../heat/aggregate";
import { eventCountLabel } from "../year/model";
import type { HeatMonthModel, HeatTile } from "./model";
import type { HeatMonthProps } from "./props";
import { heatMonthStyles, heatSwatchStyles } from "./style";
import { HeatTileButton } from "./tile";
import { useHeatMonth, type HeatMonthView } from "./use-view";

type HeatHeadProps = {
  total: string;
  title: string;
};

type HeatGridProps = {
  view: HeatMonthView;
};

type WeekdayHeaderProps = {
  week: HeatTile[];
  settings: ViewSettings;
};

type HeatFootProps = {
  model: HeatMonthModel;
  settings: ViewSettings;
  isSettled: boolean;
};

const heatCopy = {
  quiet: "A quiet month",
  busiest: (day: string) => `Busiest: ${day}`,
  less: "Less",
  more: "More",
};

const heatLevels = Object.values(HeatLevel);

const gridMotion = {
  full: { initial: { opacity: 0, y: 10 }, animate: { opacity: 1, y: 0 }, transition: motionTokens.springGentle },
  reduced: { initial: { opacity: 0 }, animate: { opacity: 1 }, transition: motionTokens.fade },
  exit: { opacity: 0 },
};

const styles = heatMonthStyles();

function HeatHead({ total, title }: HeatHeadProps) {
  return (
    <div className={styles.head()}>
      <p className={styles.summary()}>
        <small className={styles.summaryLabel()}>{title}</small>
        <b className={styles.summaryValue()}>{total}</b>
      </p>
    </div>
  );
}

function monthSummaryOf({ model, settings, isSettled }: HeatFootProps): string {
  if (!isSettled) {
    return "";
  }
  const busiest = model.busiest;
  if (busiest === null) {
    return heatCopy.quiet;
  }
  return heatCopy.busiest(formatPlainDate(busiest, settings, { weekday: "short", month: "short", day: "numeric" }));
}

function HeatFoot(props: HeatFootProps) {
  const summary = monthSummaryOf(props);

  return (
    <div className={styles.foot()} data-slot="heat-month-foot">
      <span>{summary}</span>
      <span className={styles.legend()}>
        <span>{heatCopy.less}</span>
        <span aria-hidden="true" className={styles.swatches()}>
          {heatLevels.map((level) => (
            <span key={level} className={heatSwatchStyles({ level })} />
          ))}
        </span>
        <span>{heatCopy.more}</span>
      </span>
    </div>
  );
}

function WeekdayHeader({ week, settings }: WeekdayHeaderProps) {
  return (
    <div className={styles.weekdays()} role="row">
      {week.map((tile) => (
        <span key={tile.date} className={styles.weekday()} role="columnheader">
          <span aria-hidden="true">{formatPlainDate(tile.date, settings, { weekday: "narrow" })}</span>
          <span className={styles.spoken()}>{formatPlainDate(tile.date, settings, { weekday: "long" })}</span>
        </span>
      ))}
    </div>
  );
}

function HeatGrid({ view }: HeatGridProps) {
  const { gridRef, onKeyDown, propsFor } = view.focus;
  const title = formatPlainDate(view.month, view.settings, { month: "long", year: "numeric" });

  return (
    <div ref={gridRef} aria-label={title} className={styles.grid()} onKeyDown={onKeyDown} role="grid">
      <WeekdayHeader settings={view.settings} week={view.model.weeks[0] ?? []} />
      {view.model.weeks.map((week) => (
        <div key={week[0]?.date} className={styles.row()} role="row">
          {week.map((tile) => (
            <HeatTileButton
              key={tile.date}
              focusProps={propsFor(tile.date)}
              look={view.look}
              onSelect={view.select}
              tile={tile}
            />
          ))}
        </div>
      ))}
    </div>
  );
}

function HeatStage({ view }: HeatGridProps) {
  const reduceMotion = useReducedMotion() ?? false;
  const entrance = reduceMotion ? gridMotion.reduced : gridMotion.full;

  return (
    <AnimatePresence initial={false} mode="wait">
      <motion.div
        key={view.month}
        animate={entrance.animate}
        exit={gridMotion.exit}
        initial={entrance.initial}
        transition={entrance.transition}
      >
        <HeatGrid view={view} />
      </motion.div>
    </AnimatePresence>
  );
}

function HeatMonth(props: HeatMonthProps) {
  const view = useHeatMonth(props);

  return (
    <div className={styles.root()} data-slot="heat-month" dir={view.direction}>
      <HeatHead
        title={formatPlainDate(view.month, view.settings, { month: "long", year: "numeric" })}
        total={eventCountLabel(view.model.total)}
      />
      <div className={styles.body()}>
        <HeatStage view={view} />
      </div>
      <HeatFoot isSettled={props.isSettled} model={view.model} settings={view.settings} />
      {view.message && <LiveRegion message={view.message} />}
    </div>
  );
}

export { HeatMonth };
