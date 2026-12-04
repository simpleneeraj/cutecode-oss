import { tv } from "tailwind-variants";

export const accordionSettingsStyles = tv(
  {
    slots: {
      accordion: "w-full max-w-md min-w-0",
      trigger: "flex min-w-0 items-center gap-3",
      icon: "size-5 shrink-0 text-muted-foreground",
      text: "flex min-w-0 flex-col gap-0.5",
      summary: "text-density-footnote font-normal text-muted-foreground",
      list: "flex flex-col gap-4",
      row: "w-full flex-row items-center justify-between gap-4",
      rowText: "flex min-w-0 flex-col gap-1",
    },
  },
  { twMerge: false },
);
