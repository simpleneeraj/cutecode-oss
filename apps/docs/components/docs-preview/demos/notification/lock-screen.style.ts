import { tv } from "tailwind-variants";

export const notificationLockScreenStyles = tv(
  {
    slots: {
      screen: "flex w-full max-w-sm min-w-0 flex-col items-center gap-8 rounded-density-surface bg-muted px-4 py-10 squircle",
      clock: "flex flex-col items-center gap-1 text-foreground",
      date: "text-density-subheadline font-medium text-muted-foreground",
      time: "text-price font-semibold tabular-nums",
      list: "flex w-full flex-col items-center gap-2",
      item: "w-full max-w-90",
    },
  },
  { twMerge: false },
);
