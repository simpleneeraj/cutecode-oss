import { tv } from "tailwind-variants";

export const groupVerticalStyles = tv(
  {
    slots: {
      level: "justify-center px-0 tabular-nums",
    },
  },
  { twMerge: false },
);
