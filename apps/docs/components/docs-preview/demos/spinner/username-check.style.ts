import { tv } from "tailwind-variants";

export const spinnerUsernameCheckStyles = tv(
  {
    slots: {
      field: "w-full max-w-80 min-w-0",
      available: "text-success-foreground",
      taken: "text-destructive-foreground",
      message: "min-w-0 break-words",
    },
  },
  { twMerge: false },
);
