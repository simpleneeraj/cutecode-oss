import { tv } from "tailwind-variants";

export const sheetNotificationsStyles = tv(
  {
    slots: {
      trigger: "relative",
      count: "absolute -end-1 -top-1",
      list: "flex flex-col gap-1",
      row: "flex w-full min-w-0 items-start gap-3 rounded-item p-2 text-start outline-none hover:bg-foreground/8 focus-visible:shadow-focus",
      text: "flex min-w-0 flex-1 flex-col gap-0.5",
      message: "text-density-subheadline text-muted-foreground data-unread:text-foreground",
      person: "font-semibold text-foreground",
      time: "text-density-footnote text-muted-foreground",
      dot: "mt-2 size-2 shrink-0 rounded-full data-unread:bg-brand",
      hidden: "sr-only",
    },
  },
  { twMerge: false },
);
