import { tv } from "tailwind-variants";

export const fieldsetCardDetailsStyles = tv(
  {
    slots: {
      fieldset: "w-full max-w-md min-w-0",
      field: "w-full min-w-0",
      row: "grid w-full grid-cols-2 gap-3",
    },
  },
  { twMerge: false },
);
