import { tv } from "tailwind-variants";

export const toolbarFileSelectionStyles = tv(
  {
    slots: {
      toolbar: "w-full max-w-sm items-center",
      count: "min-w-0 flex-1 truncate ps-2 text-density-body font-medium text-foreground",
    },
  },
  { twMerge: false },
);
