import { tv } from "tailwind-variants";

export const commandPaletteStyles = tv(
  {
    slots: {
      launcher: "flex w-full flex-col items-center gap-2",
      trigger: "w-full max-w-72 justify-start text-muted-foreground",
      triggerLabel: "min-w-0 flex-1 truncate text-start",
      status: "text-density-footnote text-muted-foreground",
      icon: "text-muted-foreground",
      label: "min-w-0 truncate",
      hint: "flex items-center gap-1.5",
    },
  },
  { twMerge: false },
);
