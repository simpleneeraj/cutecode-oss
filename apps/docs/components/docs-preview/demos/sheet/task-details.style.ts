import { tv } from "tailwind-variants";

export const sheetTaskDetailsStyles = tv(
  {
    slots: {
      body: "flex flex-col gap-6",
      properties: "grid grid-cols-3 gap-x-3 gap-y-3 text-density-subheadline",
      term: "text-muted-foreground",
      value: "col-span-2 flex min-w-0 items-center gap-2 text-foreground",
      valueText: "truncate",
      avatar: "size-6",
      section: "flex flex-col gap-3",
      heading: "text-density-footnote font-medium text-muted-foreground",
      summary: "text-density-subheadline text-foreground",
      checklist: "flex flex-col gap-3",
      check: "font-normal data-done:text-muted-foreground data-done:line-through",
    },
  },
  { twMerge: false },
);
