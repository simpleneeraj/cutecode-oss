import { tv } from "tailwind-variants";

export const scrollAreaNotificationsStyles = tv(
  {
    slots: {
      card: "w-full max-w-sm min-w-0",
      body: "h-80 border-t border-border",
      list: "flex flex-col gap-1 p-2",
      item: "flex min-w-0 items-start gap-3 rounded-control p-3",
      icon: "flex size-9 shrink-0 items-center justify-center rounded-control bg-secondary text-secondary-foreground",
      text: "flex min-w-0 flex-1 flex-col gap-0.5",
      title: "truncate font-medium text-foreground",
      detail: "text-density-subheadline text-muted-foreground",
      time: "text-density-footnote text-muted-foreground",
      unreadDot: "mt-2 size-2 shrink-0 rounded-full bg-primary",
      hiddenLabel: "sr-only",
    },
  },
  { twMerge: false },
);
