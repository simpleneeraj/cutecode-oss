import { tv } from "tailwind-variants";

export const scrollAreaFilterStripStyles = tv(
  {
    slots: {
      frame: "flex w-full max-w-sm min-w-0 flex-col gap-3",
      strip: "flex gap-2 p-1",
      result: "text-density-subheadline text-muted-foreground",
    },
  },
  { twMerge: false },
);
