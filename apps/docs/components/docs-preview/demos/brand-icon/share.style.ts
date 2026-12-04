import { tv } from "tailwind-variants";

export const brandIconShareStyles = tv(
  {
    slots: {
      row: "flex w-full max-w-md min-w-0 flex-wrap items-center justify-between gap-3 border-t pt-4",
      label: "min-w-0 text-density-subheadline font-medium text-foreground",
      actions: "flex flex-wrap items-center gap-2",
    },
  },
  { twMerge: false },
);
