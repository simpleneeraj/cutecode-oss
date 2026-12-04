import { tv } from "tailwind-variants";

export const checkboxGroupExportColumnsStyles = tv(
  {
    slots: {
      form: "flex w-full max-w-sm min-w-0 flex-col gap-4",
      field: "min-w-0",
      columns: "grid grid-cols-2 gap-3",
      footer: "flex justify-end",
    },
  },
  { twMerge: false },
);
