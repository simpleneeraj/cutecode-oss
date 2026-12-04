import { tv } from "tailwind-variants";

export const fieldsetSameAsShippingStyles = tv(
  {
    slots: {
      root: "flex w-full max-w-md min-w-0 flex-col gap-4",
      fieldset: "w-full min-w-0",
      field: "w-full min-w-0",
      row: "grid w-full grid-cols-2 gap-3",
    },
  },
  { twMerge: false },
);
