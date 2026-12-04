import { tv } from "tailwind-variants";

export const avatarImageFallbackStyles = tv(
  {
    slots: {
      list: "flex w-full max-w-xs flex-col gap-3",
      row: "flex min-w-0 items-center gap-3",
      text: "flex min-w-0 flex-col",
      name: "truncate text-density-subheadline font-medium text-foreground",
      status: "truncate text-density-footnote text-muted-foreground",
    },
  },
  { twMerge: false },
);
