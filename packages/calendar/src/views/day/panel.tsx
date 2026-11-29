"use client";

import type { MouseEvent } from "react";

import type { AgendaRow as AgendaRowModel } from "../../agenda";
import { calendarOf } from "../../event";
import { AgendaRow } from "../../parts/agenda-list/agenda-row";
import { EventDetails } from "../../parts/event-details";
import { MiniMonth, type MiniMonthSource } from "../../parts/sidebar/mini-month";
import type { GridModel } from "../../parts/time-grid/model";
import type { CalendarActions } from "../../parts/time-grid/props";
import type { PlainDate } from "../../types";
import { dayCopy, spotlightWords, type Spotlight } from "./model";
import { dayPanelStyles } from "./style";

export type DayPanelState = {
  rows: AgendaRowModel[];
  spotlight: Spotlight | null;
  source: MiniMonthSource;
  isReady: boolean;
};

type DayPanelProps = {
  model: GridModel;
  panel: DayPanelState;
  actions: CalendarActions;
  onPick: (date: PlainDate) => void;
};

type SpotlightCardProps = {
  spotlight: Spotlight;
  model: GridModel;
  actions: CalendarActions;
};

type ScheduleProps = {
  rows: AgendaRowModel[];
  isReady: boolean;
  model: GridModel;
  actions: CalendarActions;
};

const styles = dayPanelStyles();

function SpotlightCard({ spotlight, model, actions }: SpotlightCardProps) {
  const { occurrence } = spotlight;
  const onDelete = actions.onEventDelete;
  const detailActions = {
    onEdit: (event: MouseEvent<HTMLButtonElement>) => actions.onEventOpen(occurrence, event.currentTarget),
    onDelete: onDelete === undefined ? undefined : () => onDelete(occurrence),
  };

  return (
    <section aria-label={spotlightWords[spotlight.kind]} className={styles.spotlight()}>
      <span className={styles.spotlightLabel()}>{spotlightWords[spotlight.kind]}</span>
      <EventDetails
        actions={detailActions}
        context={{ calendars: model.calendars, settings: model.settings }}
        occurrence={occurrence}
      />
    </section>
  );
}

function Schedule({ rows, isReady, model, actions }: ScheduleProps) {
  const isEmpty = rows.length === 0;
  return (
    <section aria-label={dayCopy.schedule} className={styles.section()}>
      <div className={styles.head()}>
        <h3 className={styles.title()}>{dayCopy.schedule}</h3>
        {rows.length > 0 && <span className={styles.count()}>{dayCopy.events(rows.length)}</span>}
      </div>
      {isEmpty && isReady && <p className={styles.quiet()}>{dayCopy.nothingPlanned}</p>}
      {!isEmpty && (
        <div className={styles.rows()}>
          {rows.map((row) => (
            <AgendaRow
              key={row.key}
              calendar={calendarOf(row.occurrence.event, model.calendars)}
              onOpen={actions.onEventOpen}
              row={row}
              view={model.blockView}
            />
          ))}
        </div>
      )}
    </section>
  );
}

function DayPanel({ model, panel, actions, onPick }: DayPanelProps) {
  const navigation = { date: model.range.anchor, onDateChange: onPick };

  return (
    <aside className={styles.root()} data-slot="day-panel">
      <div className={styles.month()}>
        <MiniMonth navigation={navigation} settings={model.settings} source={panel.source} />
      </div>
      {panel.spotlight && <SpotlightCard actions={actions} model={model} spotlight={panel.spotlight} />}
      <Schedule actions={actions} isReady={panel.isReady} model={model} rows={panel.rows} />
    </aside>
  );
}

export { DayPanel };
