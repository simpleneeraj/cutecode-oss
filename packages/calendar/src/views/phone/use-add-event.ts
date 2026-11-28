"use client";

import { resolveSettings } from "../../locale";
import { useMinuteClock } from "../../parts/now-line/clock";
import type { CalendarViewProps } from "../../parts/time-grid/props";
import { newEventRange } from "./layout";

export type AddEvent = (anchor: HTMLElement) => void;

export function usePhoneAddEvent(phone: CalendarViewProps): AddEvent | undefined {
  const now = useMinuteClock();
  const { onSlotCreate } = phone.actions;
  if (onSlotCreate === undefined) {
    return undefined;
  }
  const settings = resolveSettings(phone.options);
  return (anchor: HTMLElement) =>
    onSlotCreate({ ...newEventRange(phone.navigation.date, settings, now, phone.options.step), allDay: false }, anchor);
}
