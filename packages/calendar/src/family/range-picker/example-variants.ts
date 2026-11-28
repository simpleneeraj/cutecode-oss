export enum RangePickerVariant {
  Range = "range",
  StartOnly = "startOnly",
  Disabled = "disabled",
  Invalid = "invalid",
}

export const rangePickerVariants = [
  { value: RangePickerVariant.Range, label: "Range" },
  { value: RangePickerVariant.StartOnly, label: "Start only" },
  { value: RangePickerVariant.Disabled, label: "Disabled dates" },
  { value: RangePickerVariant.Invalid, label: "Invalid range" },
];
