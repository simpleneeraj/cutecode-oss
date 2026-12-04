import { tv } from "tailwind-variants";

export const selectAssigneeStyles = tv(
  {
    slots: {
      root: "flex w-full max-w-64 min-w-0 flex-col",
      person: "flex min-w-0 items-center gap-2",
      avatar: "size-5 text-caption2",
      name: "truncate",
    },
  },
  { twMerge: false },
);
