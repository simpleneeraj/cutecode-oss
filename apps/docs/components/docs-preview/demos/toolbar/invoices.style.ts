import { tv } from "tailwind-variants";

export const toolbarInvoicesStyles = tv(
  {
    slots: {
      toolbar: "w-full max-w-md",
      search: "flex-1",
      newLabel: "sr-only sm:not-sr-only",
    },
  },
  { twMerge: false },
);
