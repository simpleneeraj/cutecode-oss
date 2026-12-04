import { tv } from "tailwind-variants";

export const paginationCompactStyles = tv(
  {
    slots: {
      status: "px-2 text-density-subheadline text-muted-foreground tabular-nums",
    },
  },
  { twMerge: false },
);
