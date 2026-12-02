import { MockFailure } from "@/lib/mock-calendar-input";

export enum DataVariant {
  Works = "works",
  Fails = "fails",
}

export const dataVariants = [
  { value: DataVariant.Works, label: "Saves work" },
  { value: DataVariant.Fails, label: "Saves fail" },
];

export const failureOfVariant = {
  [DataVariant.Works]: MockFailure.None,
  [DataVariant.Fails]: MockFailure.Always,
};
