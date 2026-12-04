import { tv } from "tailwind-variants";

export const dialogEditProfileStyles = tv(
  {
    slots: {
      root: "flex w-full max-w-sm min-w-0 items-center gap-3",
      avatar: "size-10",
      person: "flex min-w-0 flex-1 flex-col",
      name: "truncate font-medium",
      username: "truncate text-density-footnote text-muted-foreground",
      form: "contents",
      panel: "flex flex-col gap-4",
      field: "w-full",
    },
  },
  { twMerge: false },
);
