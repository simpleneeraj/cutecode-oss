import { tv } from "tailwind-variants";

export const toggleCallControlsStyles = tv(
  {
    slots: {
      bar: "flex w-full max-w-md min-w-0 flex-row flex-wrap items-center justify-center gap-2 rounded-density-surface edge bg-card p-3",
      controls: "flex flex-row items-center gap-2",
    },
  },
  { twMerge: false },
);
