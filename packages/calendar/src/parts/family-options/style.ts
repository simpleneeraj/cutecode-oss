import { tv } from "tailwind-variants/lite";

export const familyExampleStyles = tv(
  {
    slots: {
      root: "flex min-h-full w-full flex-col items-center gap-5 rounded-density-overlay squircle wallpaper px-4 py-6 text-foreground",
      stage: "flex min-h-0 w-full max-w-md flex-col items-center gap-4",
      result: "shrink-0 text-footnote text-muted-foreground tabular-nums",
    },
  },
  { twMerge: false },
);
