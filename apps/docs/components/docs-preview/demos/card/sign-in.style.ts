import { tv } from "tailwind-variants";

export const cardSignInStyles = tv(
  {
    slots: {
      card: "w-full max-w-sm min-w-0",
      fields: "flex flex-col gap-4",
      field: "w-full",
      submit: "w-full",
    },
  },
  { twMerge: false },
);
