import { tv } from "tailwind-variants";

export const inputGroupSearchClearStyles = tv(
  {
    slots: {
      panel: "flex w-full max-w-sm min-w-0 flex-col gap-3",
      list: "flex flex-col gap-1",
      project: "truncate rounded-density-control px-2 py-1.5 text-density-subheadline text-foreground",
      empty: "px-2 py-1.5 text-density-subheadline text-muted-foreground wrap-break-word",
    },
  },
  { twMerge: false },
);
