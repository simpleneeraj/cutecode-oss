import { tv } from "tailwind-variants";

export const scrollAreaChainingStyles = tv(
  {
    slots: {
      content: "flex flex-col gap-3",
      notesFrame: "h-25 rounded-control inset-ring inset-ring-input",
      notes: "flex flex-col gap-1 p-3",
    },
  },
  { twMerge: false },
);
