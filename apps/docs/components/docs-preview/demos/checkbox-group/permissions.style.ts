import { tv } from "tailwind-variants";

export const checkboxGroupPermissionsStyles = tv(
  {
    slots: {
      card: "w-full max-w-md min-w-0",
      panel: "flex flex-col gap-6",
      section: "flex w-full min-w-0 flex-col gap-3",
      sectionHeader: "flex w-full min-w-0 items-center justify-between gap-3",
      count: "shrink-0 text-density-footnote text-muted-foreground tabular-nums",
      item: "min-w-0 items-start ps-6",
      itemText: "flex min-w-0 flex-col gap-1",
      itemDescription: "text-density-footnote font-normal text-muted-foreground",
      footer: "justify-end",
    },
  },
  { twMerge: false },
);
