import { tv } from "tailwind-variants";

export const scrollAreaFillStyles = tv(
  {
    slots: {
      lines: "flex h-full flex-col justify-between",
    },
  },
  { twMerge: false },
);
