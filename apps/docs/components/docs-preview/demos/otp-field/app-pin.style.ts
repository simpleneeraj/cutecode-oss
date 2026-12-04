import { tv } from "tailwind-variants";

export const otpFieldAppPinStyles = tv(
  {
    slots: {
      card: "w-full max-w-sm min-w-0",
      fields: "flex flex-col gap-5",
      field: "w-full",
      footer: "flex flex-col items-stretch gap-3",
      status: "text-density-footnote text-muted-foreground",
    },
  },
  { twMerge: false },
);
