import { tv } from "tailwind-variants";

export const selectMultipleStyles = tv(
  {
    slots: {
      root: "flex w-full max-w-64 min-w-0 flex-col",
    },
  },
  { twMerge: false },
);
