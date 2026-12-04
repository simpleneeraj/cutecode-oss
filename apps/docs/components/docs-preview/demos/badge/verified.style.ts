import { tv } from "tailwind-variants";

export const badgeVerifiedStyles = tv(
  {
    slots: {
      profile: "flex min-w-0 max-w-full items-center gap-3",
      details: "flex min-w-0 flex-col",
      nameRow: "flex min-w-0 items-center gap-1.5",
      name: "truncate font-medium",
      handle: "truncate text-density-footnote text-muted-foreground",
    },
  },
  { twMerge: false },
);
