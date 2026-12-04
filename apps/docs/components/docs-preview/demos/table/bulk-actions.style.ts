import { tv } from "tailwind-variants";

export const tableBulkActionsStyles = tv(
  {
    slots: {
      frame: "flex w-full min-w-0 flex-col gap-3",
      bar: "flex min-h-control-medium items-center justify-between gap-3 px-1",
      count: "text-density-subheadline text-muted-foreground tabular-nums",
      actions: "flex items-center gap-2",
      email: "block max-w-56 truncate font-medium",
      muted: "text-muted-foreground",
      empty: "py-6 text-center text-muted-foreground",
      emptyContent: "flex flex-col items-center gap-3",
    },
  },
  { twMerge: false },
);
