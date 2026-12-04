import { tv } from "tailwind-variants";

export const stickyNoteChecklistStyles = tv(
  {
    slots: {
      list: "flex min-w-0 flex-col gap-2.5",
      title: "font-semibold",
      item: "min-w-0 text-density-subheadline text-note-ink has-data-checked:text-note-ink/60 has-data-checked:line-through",
    },
  },
  { twMerge: false },
);
