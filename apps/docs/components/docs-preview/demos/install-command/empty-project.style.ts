import { tv } from "tailwind-variants";

export const installCommandEmptyProjectStyles = tv(
  {
    slots: {
      command: "w-full min-w-0 text-start",
    },
  },
  { twMerge: false },
);
