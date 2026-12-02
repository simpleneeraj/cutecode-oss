"use client";

import type { EventOccurrence } from "../../types";
import { CalendarStatusKind } from "../state/status";
import { AllDayRow } from "./all-day-row";
import { BodyRow } from "./body-row";
import type { GridColumn } from "./columns";
import type { FoldEdge } from "./fold";
import { FoldPill } from "./fold-pill";
import { hourHeightStyle } from "./geometry";
import { HeaderRow, SpokenHeaderRow } from "./header-row";
import { GridLayout } from "./model";
import { timeGridStyles } from "./style";
import { useGridScrollRef } from "./use-grid-scroll";
import type { TimeGridViewState } from "./use-time-grid-view";

export type TimeGridActions = {
  onOpen: (occurrence: EventOccurrence, anchor?: HTMLElement | null) => void;
  onOpenDay: ((column: GridColumn) => void) | null;
  onToggleFold: (edge: FoldEdge) => void;
};

type TimeGridProps = {
  view: TimeGridViewState;
};

const styles = timeGridStyles();

function TimeGrid({ view }: TimeGridProps) {
  const { model, gridRef, columnsRef, keyboard, actions, status } = view;
  const isBusy = status.kind === CalendarStatusKind.Loading;
  const { earlier, later } = model.pills;
  const columnCount = model.columns.length;
  const scrollAreaRef = useGridScrollRef(model);
  const hasDayHeaders = model.gridLayout === GridLayout.Columns;

  return (
    <div
      ref={gridRef}
      aria-busy={isBusy}
      aria-label={`${model.heading.title}, ${model.heading.subtitle}`}
      className={styles.root()}
      data-slot="time-grid"
      onBlur={keyboard.onBlur}
      onFocusCapture={keyboard.onFocusCapture}
      onKeyDown={keyboard.onKeyDown}
      role="grid"
      style={hourHeightStyle(model.blockView.hourHeight)}
    >
      <div className={styles.sticky({ hasDayHeaders })} role="rowgroup">
        {hasDayHeaders ? <HeaderRow model={model} onOpenDay={actions.onOpenDay} /> : <SpokenHeaderRow model={model} />}
        <AllDayRow focus={keyboard.focus} model={model} onOpen={actions.onOpen} />
      </div>
      <div ref={scrollAreaRef} className={styles.scrollArea()} role="rowgroup">
        {earlier && <FoldPill columnCount={columnCount} hasSecondaryZone={model.secondary !== null} onToggle={actions.onToggleFold} pill={earlier} />}
        <BodyRow columnsRef={columnsRef} focus={keyboard.focus} isBusy={isBusy} model={model} onOpen={actions.onOpen} />
        {later && <FoldPill columnCount={columnCount} hasSecondaryZone={model.secondary !== null} onToggle={actions.onToggleFold} pill={later} />}
      </div>
    </div>
  );
}

export { TimeGrid };
