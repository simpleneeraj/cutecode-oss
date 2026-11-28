export enum IcsExampleState {
  Sample = "sample",
  Empty = "empty",
  Failed = "failed",
}

export const icsVariants = [
  { value: IcsExampleState.Sample, label: "Sample feed" },
  { value: IcsExampleState.Empty, label: "Empty feed" },
  { value: IcsExampleState.Failed, label: "Failed feed" },
];
