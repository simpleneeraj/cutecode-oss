"use client";

import { useMemo } from "react";

import { plainDateOrUndefined, toIsoString, toPlainDate } from "../../calendar/normalize-event";
import type { DateInput } from "../../calendar/props";
import { familyOptionsOf, useZoneSettings } from "../../calendar/settings";
import { todayIn } from "../../calendar/system-settings";
import { useControllableState } from "../../calendar/use-controllable-state";
import type { FamilyOptions } from "../../parts/family-options/use-family-settings";
import type { PlainDate } from "../../types";
import type { DateRangeInput, DateRangeValue, DateValueProps, FlatSettingsProps, RangeValueProps } from "./props";

export type FamilyInput = {
  options: FamilyOptions;
  timeZone: string;
  today: PlainDate;
};

type PartialRange = Partial<DateRangeValue>;

export function plainDateOrNull(value: DateInput | null | undefined, timeZone: string): PlainDate | null {
  return value === undefined || value === null ? null : toPlainDate(value, timeZone);
}

export function plainRangeOf(value: Partial<DateRangeInput> | null | undefined, timeZone: string): PartialRange | null {
  if (value === undefined || value === null) {
    return null;
  }
  return { start: plainDateOrUndefined(value.start, timeZone), end: plainDateOrUndefined(value.end, timeZone) };
}

export function fallbackDateOf(now: string | undefined, timeZone: string): PlainDate {
  return now === undefined ? todayIn(timeZone) : toPlainDate(now, timeZone);
}

export function useFamilyInput(settings: FlatSettingsProps): FamilyInput {
  const { locale, timeZone } = useZoneSettings(settings);
  const { weekStartsOn } = settings;
  const now = settings.now === undefined ? undefined : toIsoString(settings.now);
  const options = useMemo(() => familyOptionsOf({ weekStartsOn, now }, { locale, timeZone }), [locale, timeZone, weekStartsOn, now]);
  return { options, timeZone, today: fallbackDateOf(now, timeZone) };
}

export function useDateValue(props: DateValueProps, timeZone: string): [PlainDate | null, (date: PlainDate) => void] {
  return useControllableState<PlainDate | null>({
    value: props.value === undefined ? undefined : plainDateOrNull(props.value, timeZone),
    defaultValue: () => plainDateOrNull(props.defaultValue, timeZone),
    onChange: (date) => {
      if (date !== null) {
        props.onValueChange?.(date);
      }
    },
  });
}

export function useRangeValue(props: RangeValueProps, timeZone: string): [PartialRange | null, (range: DateRangeValue) => void] {
  return useControllableState<PartialRange | null>({
    value: props.value === undefined ? undefined : plainRangeOf(props.value, timeZone),
    defaultValue: () => plainRangeOf(props.defaultValue, timeZone),
    onChange: (range) => {
      if (range?.start !== undefined && range.end !== undefined) {
        props.onValueChange?.({ start: range.start, end: range.end });
      }
    },
  });
}
