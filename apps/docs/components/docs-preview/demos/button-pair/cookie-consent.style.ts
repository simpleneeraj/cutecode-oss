import { tv } from "tailwind-variants";

export const buttonPairCookieConsentStyles = tv(
  {
    slots: {
      card: "w-full max-w-md min-w-0",
      panel: "flex flex-col items-start gap-3",
      status: "text-sm text-muted-foreground",
    },
  },
  { twMerge: false },
);
