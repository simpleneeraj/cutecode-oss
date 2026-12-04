import { tv } from "tailwind-variants";

export const cardStatStyles = tv(
  {
    slots: {
      card: "w-full max-w-xs min-w-0",
      summary: "flex min-w-0 items-center justify-between gap-4",
    },
  },
  { twMerge: false },
);
