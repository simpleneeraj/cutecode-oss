export enum DatePickerVariant {
  Single = "single",
  Neutral = "neutral",
  Disabled = "disabled",
}

export const datePickerVariants = [
  { value: DatePickerVariant.Single, label: "Single" },
  { value: DatePickerVariant.Neutral, label: "Neutral frame" },
  { value: DatePickerVariant.Disabled, label: "Disabled dates" },
];
