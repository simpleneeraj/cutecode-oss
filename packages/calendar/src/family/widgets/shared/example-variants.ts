export enum WidgetExampleState {
  Ready = "ready",
  DayDone = "dayDone",
  Placeholder = "placeholder",
  Busy = "busy",
  Free = "free",
}

export const widgetVariants = [
  { value: WidgetExampleState.Ready, label: "Today" },
  { value: WidgetExampleState.DayDone, label: "Day done" },
  { value: WidgetExampleState.Placeholder, label: "Placeholder" },
  { value: WidgetExampleState.Busy, label: "Busy" },
  { value: WidgetExampleState.Free, label: "Free day" },
];
