export enum CompactMonthVariant {
  Selected = "selected",
  Loading = "loading",
  EmptyMonth = "emptyMonth",
}

export const compactMonthVariants = [
  { value: CompactMonthVariant.Selected, label: "Selected" },
  { value: CompactMonthVariant.Loading, label: "Loading" },
  { value: CompactMonthVariant.EmptyMonth, label: "Empty month" },
];
