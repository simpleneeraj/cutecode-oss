export enum HeatExampleState {
  Count = "count",
  Heat = "heat",
  Quiet = "quiet",
  Loading = "loading",
}

export const heatMonthVariants = [
  { value: HeatExampleState.Count, label: "Count" },
  { value: HeatExampleState.Heat, label: "Heat" },
  { value: HeatExampleState.Quiet, label: "Quiet month" },
  { value: HeatExampleState.Loading, label: "Loading" },
];
