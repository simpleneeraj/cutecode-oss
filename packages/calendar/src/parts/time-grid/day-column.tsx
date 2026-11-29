import { use } from "react";

import { formatDayLabel } from "../../locale";
import { FocusTarget, type EventOccurrence, type GridFocus } from "../../types";
import { DragContext } from "../drag/context";
import { useDropCellRef } from "../drag/source";
import { NowLine } from "../now-line";
import { NowEmphasis } from "../now-line/emphasis";
import { slotKey, type FocusProps } from "../roving-focus/focus-key";
import { offsetAt } from "./axis";
import { ColumnEvents } from "./column-events";
import { ColumnShading } from "./column-shading";
import type { GridColumn } from "./columns";
import { DraftGhost } from "./draft-ghost";
import { columnOfFocus } from "./focus";
import { rowsLength } from "./geometry";
import { GridLayout, type GridModel } from "./model";
import { dayColumnStyles } from "./style";

export type ColumnFocus = {
  activeFocus: GridFocus;
  focusPropsFor: (key: string) => FocusProps;
};

type DayColumnProps = {
  column: GridColumn;
  model: GridModel;
  focus: ColumnFocus;
  onOpen: (occurrence: EventOccurrence, anchor?: HTMLElement | null) => void;
};

function focusRingOffset(column: GridColumn, model: GridModel, focus: GridFocus): number | null {
  const isHere = focus.target === FocusTarget.Slot && columnOfFocus(focus, model) === column;
  return isHere ? offsetAt(column.track, focus.minute, model.visible) : null;
}

function NowMark({ column, model }: Pick<DayColumnProps, "column" | "model">) {
  if (column.nowOffset === null) {
    return null;
  }
  const isFocusDay = model.gridLayout === GridLayout.FocusDay;
  if (isFocusDay) {
    return <NowLine emphasis={NowEmphasis.Focus} label={model.nowLabel?.text} offset={column.nowOffset} />;
  }
  return <NowLine emphasis={NowEmphasis.Today} offset={column.nowOffset} />;
}

function DayColumn({ column, model, focus, onOpen }: DayColumnProps) {
  const { date } = column.column.day;
  const styles = dayColumnStyles({ isWeekend: column.isWeekend });
  const drag = use(DragContext);
  const dropRef = useDropCellRef(drag?.gridId ?? null, date, column.focusKey);
  const dayLabel = formatDayLabel(date, model.settings);
  const label = column.resource === null ? dayLabel : `${column.resource.name}, ${dayLabel}`;

  return (
    <div
      ref={dropRef}
      {...focus.focusPropsFor(slotKey(date, column.focusKey))}
      {...drag?.handlersFor?.(column)}
      aria-label={label}
      className={styles.root()}
      data-column-key={column.focusKey}
      data-date={date}
      data-slot="day-column"
      role="gridcell"
      style={{ blockSize: rowsLength(model.visible.rows.length) }}
    >
      <ColumnShading column={column} ringOffset={focusRingOffset(column, model, focus.activeFocus)} />
      <ColumnEvents column={column} focusPropsFor={focus.focusPropsFor} model={model} onOpen={onOpen} />
      <DraftGhost column={column} model={model} />
      <NowMark column={column} model={model} />
    </div>
  );
}

export { DayColumn };
