"use client";

import { flushSync } from "react-dom";

import { minutes } from "../../time";
import type { GridFocus, KeyCommand, PlainDate, TextDirection } from "../../types";
import { dayKey, daySlot } from "../month-grid/focus";
import { focusElement, useGridFocus } from "../roving-focus/use-grid-focus";
import { dayColumnKey } from "../time-grid/focus";
import { moveRevealing, moveWithin } from "./move";

export type DateGridFocusOptions = {
  dates: PlainDate[];
  fallbackDate: PlainDate;
  direction: TextDirection;
  timeZone: string;
  onReveal?: (date: PlainDate) => void;
  canReveal?: (date: PlainDate) => boolean;
};

const revealAny = () => true;

export type DateCellFocus = {
  tabIndex: number;
  "data-focus-key": string;
  onFocus: () => void;
};

export function useDateGridFocus(options: DateGridFocusOptions) {
  const { dates, fallbackDate, direction, timeZone, onReveal, canReveal = revealAny } = options;
  const grid = { dates, columnKeys: [dayColumnKey], stepMinutes: minutes.hour, days: [], timeZone };
  const reveal = (date: PlainDate) => {
    const isShown = dates.includes(date);
    if (isShown || onReveal === undefined) {
      return;
    }
    flushSync(() => onReveal(date));
    focusElement(gridFocus.gridRef.current, dayKey(date));
  };
  const moveInside = (focus: GridFocus, command: KeyCommand) => moveWithin(focus, command, dates);
  const moveBeyond = (focus: GridFocus, command: KeyCommand) => moveRevealing(focus, command, dates, canReveal);
  const gridFocus = useGridFocus({
    grid,
    initialFocus: daySlot(fallbackDate),
    direction,
    move: onReveal === undefined ? moveInside : moveBeyond,
    onFocusChange: (focus) => reveal(focus.date),
  });
  const isFocusShown = dates.includes(gridFocus.focus.date);
  const activeDate = isFocusShown ? gridFocus.focus.date : fallbackDate;
  const cellFocus = (date: PlainDate): DateCellFocus => ({
    tabIndex: date === activeDate ? 0 : -1,
    "data-focus-key": dayKey(date),
    onFocus: () => gridFocus.select(daySlot(date)),
  });
  return { gridRef: gridFocus.gridRef, onKeyDown: gridFocus.onKeyDown, cellFocus };
}
