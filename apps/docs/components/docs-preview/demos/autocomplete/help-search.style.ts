import { tv } from "tailwind-variants";

export const autocompleteHelpSearchStyles = tv(
  {
    slots: {
      root: "flex w-full max-w-80 min-w-0 flex-col",
      suggestion: "truncate",
    },
  },
  { twMerge: false },
);
