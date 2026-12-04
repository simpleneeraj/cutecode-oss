import { tv } from "tailwind-variants";

export const tableCardFrameStyles = tv(
  {
    slots: {
      frame: "w-full",
      amount: "text-end",
      invoice: "font-medium",
      date: "text-muted-foreground",
      footer: "text-density-subheadline text-muted-foreground",
    },
  },
  { twMerge: false },
);
