import { tv } from "tailwind-variants";

export const chipRepositoryStyles = tv(
  {
    slots: {
      card: "w-full max-w-sm min-w-0",
      chips: "flex flex-wrap gap-2",
      updated: "text-density-footnote text-muted-foreground",
    },
  },
  { twMerge: false },
);
