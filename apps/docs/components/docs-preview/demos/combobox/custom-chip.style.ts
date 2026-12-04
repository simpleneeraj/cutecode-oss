import { tv } from "tailwind-variants";

export const comboboxCustomChipStyles = tv(
  {
    slots: {
      chips:
        "flex w-72 flex-wrap items-center gap-1 rounded-control bg-card p-1 outline-none inset-ring inset-ring-input focus-within:shadow-focus",
      chip: "flex items-center rounded-full bg-foreground/8 ps-2.5 text-xs font-medium text-foreground",
    },
  },
  { twMerge: false },
);
