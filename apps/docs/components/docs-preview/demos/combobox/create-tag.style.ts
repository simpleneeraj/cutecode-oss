import { tv } from "tailwind-variants";

export const comboboxCreateTagStyles = tv(
  {
    slots: {
      root: "flex w-full max-w-80 min-w-0 flex-col",
      create: "flex min-w-0 items-center gap-2",
      createText: "truncate",
    },
  },
  { twMerge: false },
);
