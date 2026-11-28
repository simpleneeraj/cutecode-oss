import { useMemo, useState } from "react";

import type { CalendarVisibility } from "../parts/sidebar/props";
import type { CalendarInput, CalendarProps } from "./props";

export type VisibilityOverrides = ReadonlyMap<string, boolean>;

export enum VisibilityChangeKind {
  Notify = "notify",
  Override = "override",
}

export type VisibilityChange =
  | { kind: VisibilityChangeKind.Notify; calendars: CalendarInput[] }
  | { kind: VisibilityChangeKind.Override; calendarId: string; visible: boolean };

type VisibilityChangeInput = {
  inputs: CalendarInput[] | undefined;
  calendarId: string;
  visible: boolean;
  isControlled: boolean;
};

type Toggleable = {
  id: string;
  visible?: boolean;
};

const noOverrides: VisibilityOverrides = new Map();

export function shownCalendarsOf<Item extends Toggleable>(items: Item[], overrides: VisibilityOverrides): Item[] {
  return items.map((item) => {
    const visible = overrides.get(item.id);
    return visible === undefined ? item : { ...item, visible };
  });
}

export function visibilityChangeOf({ inputs, calendarId, visible, isControlled }: VisibilityChangeInput): VisibilityChange {
  const isInput = inputs?.some((input) => input.id === calendarId) === true;
  const notifiesParent = isControlled && isInput;
  if (!notifiesParent) {
    return { kind: VisibilityChangeKind.Override, calendarId, visible };
  }
  const calendars = (inputs ?? []).map((input) => (input.id === calendarId ? { ...input, visible } : input));
  return { kind: VisibilityChangeKind.Notify, calendars };
}

export function withOverride(overrides: VisibilityOverrides, calendarId: string, visible: boolean): VisibilityOverrides {
  return new Map(overrides).set(calendarId, visible);
}

export function withoutListed(overrides: VisibilityOverrides, inputs: CalendarInput[] | undefined): VisibilityOverrides {
  const listedIds = new Set(inputs?.map((input) => input.id));
  return new Map([...overrides].filter(([calendarId]) => !listedIds.has(calendarId)));
}

export function useCalendarVisibility({ calendars: inputs, onCalendarsChange }: CalendarProps) {
  const [allOverrides, setOverrides] = useState(noOverrides);
  const isControlled = onCalendarsChange !== undefined;
  const overrides = useMemo(
    () => (isControlled ? withoutListed(allOverrides, inputs) : allOverrides),
    [isControlled, allOverrides, inputs],
  );
  const calendars = useMemo(() => inputs && shownCalendarsOf(inputs, overrides), [inputs, overrides]);
  const changeVisibility = (calendarId: string, visible: boolean) => {
    const change = visibilityChangeOf({ inputs, calendarId, visible, isControlled });
    if (change.kind === VisibilityChangeKind.Notify) {
      onCalendarsChange?.(change.calendars);
      return;
    }
    setOverrides((current) => withOverride(current, change.calendarId, change.visible));
  };
  const visibility: CalendarVisibility = { onVisibilityChange: changeVisibility };
  return { calendars, overrides, visibility };
}
