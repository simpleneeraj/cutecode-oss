import { tv } from "tailwind-variants";

export const badgeInvoiceStatusStyles = tv(
  {
    slots: {
      number: "font-medium",
      customer: "text-muted-foreground",
      amount: "text-end tabular-nums",
    },
  },
  { twMerge: false },
);
