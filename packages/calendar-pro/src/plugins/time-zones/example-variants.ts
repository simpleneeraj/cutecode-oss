export enum TimeZonesExampleState {
  Banner = "banner",
  ColumnOnly = "columnOnly",
  ClockChange = "clockChange",
}

export const timeZonesVariants = [
  { value: TimeZonesExampleState.Banner, label: "Banner on" },
  { value: TimeZonesExampleState.ColumnOnly, label: "Banner off" },
  { value: TimeZonesExampleState.ClockChange, label: "Clock change" },
];
