import { tv } from "tailwind-variants";

export const commandCreateLabelStyles = tv(
  {
    slots: {
      frame: "flex h-80 w-full max-w-xs flex-col overflow-hidden rounded-density-surface edge bg-popover shadow-rest",
      icon: "text-muted-foreground",
      name: "min-w-0 flex-1 truncate",
      check: "text-primary",
      summary: "min-w-0 truncate",
    },
  },
  { twMerge: false },
);
