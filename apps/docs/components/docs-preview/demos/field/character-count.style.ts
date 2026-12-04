import { tv } from "tailwind-variants";

export const fieldCharacterCountStyles = tv(
  {
    slots: {
      field: "w-full max-w-sm min-w-0",
      footer: "flex w-full min-w-0 items-start justify-between gap-4",
      count: "shrink-0 text-density-footnote text-muted-foreground tabular-nums",
    },
    variants: {
      isFull: {
        true: { count: "font-medium text-foreground" },
      },
    },
  },
  { twMerge: false },
);
