import { tv } from "tailwind-variants";

export const buttonPairUnsavedChangesStyles = tv(
  {
    slots: {
      card: "w-full max-w-sm min-w-0",
      footer: "flex flex-wrap items-center justify-between gap-3",
      status: "min-w-0 text-sm text-muted-foreground",
    },
  },
  { twMerge: false },
);
