"use client";

import { useFamilySettings } from "../../../parts/family-options/use-family-settings";
import { useFamilyInput } from "../../flat/use-family-input";
import { useFlatEvents } from "../../flat/use-flat-events";
import { widgetDay } from "./model";
import type { WidgetProps } from "./props";

export function useWidgetDay(props: WidgetProps) {
  const { options, timeZone } = useFamilyInput(props);
  const { events, calendars } = useFlatEvents(props, timeZone);
  const { settings, now, direction } = useFamilySettings(options);
  const data = { events, calendars };
  const day = now === null ? null : widgetDay(data, now, timeZone);
  const isPlaceholder = (props.placeholder ?? false) || day === null;
  return { settings, now, day, isPlaceholder, direction, data };
}
