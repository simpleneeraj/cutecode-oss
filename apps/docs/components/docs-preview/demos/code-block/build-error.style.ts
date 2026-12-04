import { tv } from "tailwind-variants";

export const codeBlockBuildErrorStyles = tv(
  {
    slots: {
      root: "flex w-full max-w-135 min-w-0 flex-col gap-4",
    },
  },
  { twMerge: false },
);
