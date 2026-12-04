import { tv } from "tailwind-variants";

export const cardTableStyles = tv(
  {
    slots: {
      card: "w-full",
      name: "font-medium",
      email: "text-muted-foreground",
    },
  },
  { twMerge: false },
);
