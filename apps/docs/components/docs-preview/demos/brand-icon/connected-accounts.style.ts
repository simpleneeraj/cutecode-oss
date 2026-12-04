import { tv } from "tailwind-variants";

export const brandIconConnectedAccountsStyles = tv(
  {
    slots: {
      card: "w-full max-w-md min-w-0",
      list: "flex flex-col gap-4",
      row: "flex min-w-0 items-center gap-3",
      tile: "flex size-10 shrink-0 items-center justify-center rounded-control bg-secondary text-foreground",
      icon: "size-5",
      body: "flex min-w-0 flex-1 flex-col gap-0.5",
      name: "truncate text-density-subheadline font-medium text-foreground",
      status: "truncate text-density-footnote text-muted-foreground",
    },
  },
  { twMerge: false },
);
