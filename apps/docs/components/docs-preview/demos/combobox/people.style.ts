import { tv } from "tailwind-variants";

export const comboboxPeopleStyles = tv(
  {
    slots: {
      root: "flex w-full max-w-72 min-w-0 flex-col",
      person: "flex min-w-0 items-center gap-2",
      avatar: "size-6 text-caption2",
      details: "flex min-w-0 flex-col",
      name: "truncate",
      role: "truncate text-density-footnote text-muted-foreground",
    },
  },
  { twMerge: false },
);
