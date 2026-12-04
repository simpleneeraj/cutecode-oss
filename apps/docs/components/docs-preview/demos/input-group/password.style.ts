import { tv } from "tailwind-variants";

export const inputGroupPasswordStyles = tv(
  {
    slots: {
      field: "w-full max-w-sm min-w-0",
    },
  },
  { twMerge: false },
);
