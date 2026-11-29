"use client";

import { resolveSettings } from "../../locale";
import { useMinuteClock } from "../../parts/now-line/clock";
import { pinnedInstant } from "../../parts/now-line/today";
import type { CalendarViewProps } from "../../parts/time-grid/props";
import { newEventRange } from "./layout";

export type AddEvent = (anchor: HTMLElement) => void;

export function usePhoneAddEvent(phone: CalendarViewProps): AddEvent | undefined {
  const settings = resolveSettings(phone.options);
  const now = useMinuteClock(pinnedInstant(phone.options.now, settings.timeZone));
  const { onSlotCreate } = phone.actions;
  if (onSlotCreate === undefined) {
    return undefined;
  }
  return (anchor: HTMLElement) =>
    onSlotCreate({ ...newEventRange(phone.navigation.date, settings, now, phone.options.step), allDay: false }, anchor);
}
