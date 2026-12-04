import { tv } from "tailwind-variants";

export const otpFieldInviteCodeStyles = tv(
  {
    slots: {
      card: "w-full max-w-sm min-w-0",
      field: "w-full",
      join: "w-full",
    },
  },
  { twMerge: false },
);
