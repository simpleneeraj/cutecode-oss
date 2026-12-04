import { tv } from "tailwind-variants";

export const switchNotificationSettingsStyles = tv(
  {
    slots: {
      list: "flex w-full max-w-md min-w-0 flex-col rounded-density-surface edge bg-card",
      row: "w-full min-w-0 flex-row items-center gap-3 border-b px-4 py-3 last:border-b-0",
      icon: "size-5 shrink-0 text-muted-foreground",
      text: "flex min-w-0 flex-1 flex-col gap-1",
      title: "wrap-break-word",
    },
  },
  { twMerge: false },
);
