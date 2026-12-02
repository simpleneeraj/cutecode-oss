import { tv } from "tailwind-variants/lite";

export const widgetWallStyles = tv(
  {
    slots: {
      grid: "flex w-full flex-wrap items-start justify-center gap-3 md:gap-6",
      wide: "flex min-w-0 max-w-full",
      cluster: "grid shrink-0 grid-cols-2 gap-3 md:gap-6",
      pair: "flex min-w-0 max-w-full",
    },
  },
  { twMerge: false },
);
