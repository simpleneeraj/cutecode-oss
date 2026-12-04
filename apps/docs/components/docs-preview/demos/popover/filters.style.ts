import { tv } from "tailwind-variants";

export const popoverFiltersStyles = tv(
  {
    slots: {
      panel: "flex w-64 max-w-full min-w-0 flex-col gap-4",
      group: "flex flex-col gap-3",
      footer: "flex items-center justify-end gap-2",
    },
  },
  { twMerge: false },
);
