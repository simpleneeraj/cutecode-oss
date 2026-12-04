import { tv } from "tailwind-variants";

export const comboboxCountryStyles = tv(
  {
    slots: {
      root: "flex w-full max-w-72 min-w-0 flex-col",
    },
  },
  { twMerge: false },
);
