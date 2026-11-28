export enum DeskVariant {
  Today = "today",
  NextDay = "nextDay",
  NothingPlanned = "nothingPlanned",
}

export const deskVariants = [
  { value: DeskVariant.Today, label: "Today" },
  { value: DeskVariant.NextDay, label: "Next day" },
  { value: DeskVariant.NothingPlanned, label: "Nothing planned" },
];
