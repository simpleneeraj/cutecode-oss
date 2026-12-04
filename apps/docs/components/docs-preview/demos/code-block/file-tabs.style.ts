import { tv } from "tailwind-variants";

export const codeBlockFileTabsStyles = tv(
  {
    slots: {
      root: "flex w-full max-w-135 min-w-0 flex-col gap-4",
      header: "flex min-w-0 flex-wrap items-center justify-between gap-3",
    },
  },
  { twMerge: false },
);
