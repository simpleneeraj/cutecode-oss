import { tv } from "tailwind-variants";

export const windowLongTitleStyles = tv(
  {
    slots: {
      frame: "flex w-full max-w-xs min-w-0",
      list: "flex w-full min-w-0 flex-col",
      row: "flex min-w-0 items-center justify-between gap-4 border-b py-2 text-density-footnote last:border-b-0",
      label: "min-w-0 truncate text-muted-foreground",
      value: "shrink-0 font-medium tabular-nums",
    },
  },
  { twMerge: false },
);
