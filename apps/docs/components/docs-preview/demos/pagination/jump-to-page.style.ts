import { tv } from "tailwind-variants";

export const paginationJumpToPageStyles = tv(
  {
    slots: {
      pageField: "flex-row items-center gap-2 px-1",
      pageLabel: "font-normal text-muted-foreground",
      numberField: "w-auto",
      numberGroup: "w-16",
      pageCount: "text-density-body text-muted-foreground tabular-nums",
    },
  },
  { twMerge: false },
);
