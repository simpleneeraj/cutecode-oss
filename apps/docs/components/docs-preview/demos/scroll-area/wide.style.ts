import { tv } from "tailwind-variants";

export const scrollAreaWideStyles = tv(
  {
    slots: {
      row: "flex gap-4 pb-3",
      column: "shrink-0",
    },
  },
  { twMerge: false },
);
