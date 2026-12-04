import { tv } from "tailwind-variants";

export const notificationSendTestStyles = tv(
  {
    slots: {
      panel: "flex w-full max-w-90 min-w-0 flex-col gap-4",
      row: "flex items-center justify-between gap-4",
      text: "flex min-w-0 flex-col gap-0.5",
      label: "text-density-subheadline font-medium text-foreground",
      hint: "text-density-footnote text-muted-foreground",
      list: "flex flex-col gap-2",
    },
  },
  { twMerge: false },
);
