import { tv } from "tailwind-variants";

export const selectLabelStyles = tv(
  {
    slots: {
      root: "flex flex-col",
    },
  },
  { twMerge: false },
);
