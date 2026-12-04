import { tv } from "tailwind-variants";

export const fieldsetBillingAddressStyles = tv(
  {
    slots: {
      form: "w-full max-w-md min-w-0",
      fieldset: "w-full min-w-0",
      field: "w-full min-w-0",
      row: "grid w-full grid-cols-2 gap-3",
      footer: "flex flex-wrap items-center gap-3",
      status: "min-w-0 text-density-footnote text-muted-foreground",
    },
  },
  { twMerge: false },
);
