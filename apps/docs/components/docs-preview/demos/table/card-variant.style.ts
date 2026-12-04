import { tv } from "tailwind-variants";

export const tableCardVariantStyles = tv(
  {
    slots: {
      branch: "font-medium",
      time: "text-muted-foreground",
    },
  },
  { twMerge: false },
);
