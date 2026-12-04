import { tv } from "tailwind-variants";

export const otpFieldTwoFactorStyles = tv(
  {
    slots: {
      card: "w-full max-w-sm min-w-0",
      field: "w-full",
      verify: "w-full",
    },
  },
  { twMerge: false },
);
