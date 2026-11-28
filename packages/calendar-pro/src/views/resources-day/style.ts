import { tv } from "tailwind-variants/lite";

export const resourcesDayStyles = tv(
  {
    slots: {
      root: "flex min-h-0 min-w-0 flex-col gap-3",
      example: "flex min-h-0 min-w-0 flex-col",
    },
  },
  { twMerge: false },
);
