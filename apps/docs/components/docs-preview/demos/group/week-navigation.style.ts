import { tv } from "tailwind-variants";

export const groupWeekNavigationStyles = tv(
  {
    slots: {
      range: "min-w-36 justify-center tabular-nums",
    },
  },
  { twMerge: false },
);
