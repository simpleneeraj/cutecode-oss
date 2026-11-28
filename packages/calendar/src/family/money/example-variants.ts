export enum MoneyExampleState {
  Payment = "payment",
  NothingDue = "nothingDue",
}

export const moneyVariants = [
  { value: MoneyExampleState.Payment, label: "Day with a payment" },
  { value: MoneyExampleState.NothingDue, label: "Nothing due" },
];
