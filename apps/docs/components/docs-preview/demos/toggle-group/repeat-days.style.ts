import { tv } from "tailwind-variants";

export const toggleGroupRepeatDaysStyles = tv(
  {
    slots: {
      card: "w-full max-w-sm min-w-0",
      panel: "flex min-w-0 flex-col gap-3",
      summary: "text-density-footnote text-muted-foreground",
    },
  },
  { twMerge: false },
);
