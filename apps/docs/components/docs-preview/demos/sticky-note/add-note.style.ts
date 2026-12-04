import { tv } from "tailwind-variants";

export const stickyNoteAddNoteStyles = tv(
  {
    slots: {
      root: "flex w-full max-w-md min-w-0 flex-col gap-8",
      row: "flex w-full min-w-0 items-center gap-2",
      input: "min-w-0 flex-1",
      board: "flex min-w-0 flex-wrap justify-center gap-6",
      empty: "text-center text-density-subheadline text-muted-foreground",
    },
  },
  { twMerge: false },
);
