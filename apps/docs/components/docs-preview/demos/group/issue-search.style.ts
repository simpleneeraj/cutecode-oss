import { tv } from "tailwind-variants";

export const groupIssueSearchStyles = tv(
  {
    slots: {
      group: "w-full max-w-md min-w-0",
      state: "w-auto min-w-28 shrink-0",
      input: "min-w-0 flex-1",
    },
  },
  { twMerge: false },
);
