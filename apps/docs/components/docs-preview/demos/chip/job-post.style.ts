import { tv } from "tailwind-variants";

export const chipJobPostStyles = tv(
  {
    slots: {
      card: "w-full max-w-sm min-w-0",
      chips: "flex flex-wrap gap-2",
      apply: "w-full",
    },
  },
  { twMerge: false },
);
