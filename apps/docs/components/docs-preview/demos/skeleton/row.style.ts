import { tv } from "tailwind-variants";

export const skeletonRowStyles = tv(
  {
    slots: {
      row: "flex w-64 max-w-full min-w-0 items-center gap-3",
      avatar: "size-12 shrink-0 rounded-full",
      lines: "flex min-w-0 flex-1 flex-col gap-2",
      lineLong: "h-4 w-full",
      lineShort: "h-3 w-2/3",
    },
  },
  { twMerge: false },
);
