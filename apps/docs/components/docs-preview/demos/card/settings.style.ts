import { tv } from "tailwind-variants";

export const cardSettingsStyles = tv(
  {
    slots: {
      card: "w-full max-w-md min-w-0",
      field: "w-full",
      footer: "justify-between gap-4 border-t py-4",
      hint: "min-w-0 text-density-footnote text-muted-foreground",
    },
  },
  { twMerge: false },
);
