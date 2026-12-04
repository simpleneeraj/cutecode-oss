import { tv } from "tailwind-variants";

export const autocompleteTimezoneStyles = tv(
  {
    slots: {
      root: "flex w-full max-w-80 min-w-0 flex-col",
      field: "w-full min-w-0",
      zone: "flex min-w-0 flex-1 items-center justify-between gap-3",
      city: "truncate",
      offset: "shrink-0 text-density-footnote text-muted-foreground tabular-nums",
    },
  },
  { twMerge: false },
);
