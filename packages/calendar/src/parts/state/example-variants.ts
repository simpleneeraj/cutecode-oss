import { CalendarStatusKind } from "./status";

export const calendarStatesVariants = [
  { value: CalendarStatusKind.Offline, label: "Offline" },
  { value: CalendarStatusKind.Ready, label: "Ready" },
  { value: CalendarStatusKind.Conflict, label: "Conflict" },
];
