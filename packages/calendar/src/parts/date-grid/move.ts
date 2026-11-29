import type { GridFocus, KeyCommand, PlainDate } from "../../types";
import { moveMonthFocus } from "../month-grid/focus";

export function moveWithin(focus: GridFocus, command: KeyCommand, dates: PlainDate[]): GridFocus {
  const next = moveMonthFocus(focus, command);
  return dates.includes(next.date) ? next : focus;
}

export function moveRevealing(
  focus: GridFocus,
  command: KeyCommand,
  dates: PlainDate[],
  canReveal: (date: PlainDate) => boolean,
): GridFocus {
  const next = moveMonthFocus(focus, command);
  const isReachable = dates.includes(next.date) || canReveal(next.date);
  return isReachable ? next : focus;
}
