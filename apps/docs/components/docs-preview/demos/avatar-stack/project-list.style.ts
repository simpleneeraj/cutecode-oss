import { tv } from "tailwind-variants";

export const avatarStackProjectListStyles = tv(
  {
    slots: {
      card: "w-full max-w-sm min-w-0",
      list: "flex flex-col gap-4",
      row: "flex min-w-0 items-center gap-3",
      details: "flex min-w-0 flex-1 flex-col",
      name: "truncate text-density-subheadline font-medium text-foreground",
      meta: "truncate text-density-footnote text-muted-foreground",
      team: "shrink-0",
    },
  },
  { twMerge: false },
);
