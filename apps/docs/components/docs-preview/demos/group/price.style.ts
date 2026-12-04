import { tv } from "tailwind-variants";

export const groupPriceStyles = tv(
  {
    slots: {
      group: "w-full max-w-xs min-w-0",
      input: "min-w-0 flex-1",
    },
  },
  { twMerge: false },
);
