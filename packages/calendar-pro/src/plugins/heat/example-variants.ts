export enum HeatExampleState {
  Count = "count",
  Heat = "heat",
  Year = "year",
  Quiet = "quiet",
  Loading = "loading",
}

export const heatVariants = [
  { value: HeatExampleState.Count, label: "Count" },
  { value: HeatExampleState.Heat, label: "Heat" },
  { value: HeatExampleState.Year, label: "Year" },
  { value: HeatExampleState.Quiet, label: "Quiet month" },
  { value: HeatExampleState.Loading, label: "Loading" },
];
