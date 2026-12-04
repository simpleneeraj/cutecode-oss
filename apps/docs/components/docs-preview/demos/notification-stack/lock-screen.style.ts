import { tv } from "tailwind-variants";

export const notificationStackLockScreenStyles = tv(
  {
    slots: {
      screen:
        "flex w-96 max-w-full min-w-0 flex-col items-center gap-8 rounded-surface bg-muted px-3 pt-6 pb-8 text-foreground squircle",
      clock: "flex flex-col items-center gap-1",
      lock: "size-5 text-muted-foreground",
      date: "text-density-subheadline font-medium text-muted-foreground",
      time: "text-price font-semibold tabular-nums",
    },
  },
  { twMerge: false },
);
