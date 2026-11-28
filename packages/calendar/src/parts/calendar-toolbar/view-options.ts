import { CalendarIcon } from "@solar-icons/react/linear/calendar";
import { CalendarDateIcon } from "@solar-icons/react/linear/calendar-date";
import { Columns4Icon } from "@solar-icons/react/linear/columns-4";
import { Grid3x3Icon } from "@solar-icons/react/linear/grid-3x3";
import { ListIcon } from "@solar-icons/react/linear/list";
import type { Icon } from "@solar-icons/react/lib/types";

import type { PluginRuntime } from "../../plugins/runtime-context";
import type { ViewKey } from "../../plugins/view-key";
import { ViewKind } from "../../types";

export type ViewOption = {
  view: ViewKind;
  label: string;
  icon: Icon;
};

export const viewOptions: ViewOption[] = [
  { view: ViewKind.Day, label: "Day", icon: CalendarDateIcon },
  { view: ViewKind.Week, label: "Week", icon: Columns4Icon },
  { view: ViewKind.Month, label: "Month", icon: CalendarIcon },
  { view: ViewKind.Year, label: "Year", icon: Grid3x3Icon },
  { view: ViewKind.Agenda, label: "Agenda", icon: ListIcon },
];

export type ViewChoice = {
  key: ViewKey;
  label: string;
  icon: Icon;
};

export const allViews = viewOptions.map((option) => option.view);

export type StepLabels = {
  previous: string;
  next: string;
};

export const toolbarCopy = {
  today: "Today",
  viewGroup: "View",
};

export const stepLabels: Record<ViewKind, StepLabels> = {
  [ViewKind.Day]: { previous: "Previous day", next: "Next day" },
  [ViewKind.Week]: { previous: "Previous week", next: "Next week" },
  [ViewKind.Month]: { previous: "Previous month", next: "Next month" },
  [ViewKind.Year]: { previous: "Previous year", next: "Next year" },
  [ViewKind.Agenda]: { previous: "Earlier", next: "Later" },
};

const pluginStepLabels: StepLabels = { previous: "Previous", next: "Next" };

export function isViewKind(value: unknown): value is ViewKind {
  return viewOptions.some((option) => option.view === value);
}

export function stepLabelsOf(view: string): StepLabels {
  return isViewKind(view) ? stepLabels[view] : pluginStepLabels;
}

export function viewChoicesOf(views: ViewKind[], runtime: Pick<PluginRuntime, "views">): ViewChoice[] {
  const builtIn = viewOptions.filter((option) => views.includes(option.view));
  return [...builtIn.map(({ view, label, icon }) => ({ key: view, label, icon })), ...runtime.views];
}

export function selectViewChoice(
  key: unknown,
  onViewChange: (view: ViewKind) => void,
  runtime: Pick<PluginRuntime, "views" | "onPluginView">,
) {
  if (isViewKind(key)) {
    onViewChange(key);
    return;
  }
  const plugin = runtime.views.find((option) => option.key === key);
  if (plugin !== undefined) {
    runtime.onPluginView(plugin.key);
  }
}
