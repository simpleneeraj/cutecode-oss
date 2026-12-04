import { tv } from "tailwind-variants";

export const skeletonProfileStyles = tv(
  {
    slots: {
      card: "w-full max-w-sm min-w-0",
      panel: "flex flex-col gap-4",
      row: "flex min-w-0 items-center gap-3",
      avatar: "size-12 shrink-0",
      avatarShape: "size-12 shrink-0 rounded-full",
      text: "flex min-w-0 flex-1 flex-col gap-1",
      name: "truncate text-density-body font-semibold text-foreground",
      role: "truncate text-density-subheadline text-muted-foreground",
      nameLine: "my-1 h-4 w-32 max-w-full",
      roleLine: "my-0.5 h-3.5 w-48 max-w-full",
      action: "self-start",
    },
  },
  { twMerge: false },
);
