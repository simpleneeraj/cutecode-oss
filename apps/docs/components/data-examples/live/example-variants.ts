import { MockFailure } from "@/lib/mock-calendar-input";

export enum DataVariant {
  Works = "works",
  Fails = "fails",
}

export const dataVariants = [
  { value: DataVariant.Works, label: "Server works" },
  { value: DataVariant.Fails, label: "Server fails" },
];

export const failureOfVariant = {
  [DataVariant.Works]: MockFailure.None,
  [DataVariant.Fails]: MockFailure.Always,
};
