import { tv } from "tailwind-variants";

export const tableLoadingEmptyStyles = tv(
  {
    slots: {
      frame: "flex w-full min-w-0 flex-col gap-8",
      skeletonShort: "h-4 w-16",
      skeletonLong: "h-4 w-28",
      skeletonAmount: "h-4 w-12",
      emptyCell: "p-0 whitespace-normal",
      empty: "py-8 md:py-10",
    },
  },
  { twMerge: false },
);
