import { tv } from "tailwind-variants";

export const appIconHomeScreenStyles = tv(
  {
    slots: {
      root: "flex w-full max-w-sm min-w-0 flex-col gap-6",
      grid: "grid grid-cols-4 gap-x-3 gap-y-4",
      dock: "grid grid-cols-4 gap-x-3 rounded-density-surface bg-secondary p-3",
      app: "flex min-w-0 press flex-col items-center gap-1.5 rounded-control outline-none focus-visible:shadow-focus",
      tile: "relative",
      badge: "absolute -end-1.5 -top-1.5",
      hiddenText: "sr-only",
      name: "w-full truncate text-center text-density-caption text-foreground",
    },
  },
  { twMerge: false },
);
