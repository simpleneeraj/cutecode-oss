import { tv } from "tailwind-variants/lite";

export const recurringExampleStyles = tv(
  {
    slots: {
      root: "flex min-h-0 min-w-0 flex-col gap-3.5",
      card: "glass flex flex-col rounded-density-overlay p-3.5 shadow-glass",
    },
  },
  { twMerge: false },
);
