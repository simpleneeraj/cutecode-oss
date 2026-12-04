import { tv } from "tailwind-variants";

export const checkboxGroupCookiePreferencesStyles = tv(
  {
    slots: {
      panel: "flex w-full max-w-md min-w-0 flex-col gap-5",
      heading: "flex flex-col gap-1",
      title: "text-density-body font-semibold text-foreground",
      description: "text-density-footnote text-muted-foreground",
      group: "w-full min-w-0 gap-4",
      item: "min-w-0 items-start",
      itemText: "flex min-w-0 flex-col gap-1",
      itemDescription: "text-density-footnote font-normal text-muted-foreground",
      actions: "flex flex-wrap justify-end gap-2",
    },
  },
  { twMerge: false },
);
