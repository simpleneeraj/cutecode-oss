import { tv } from "tailwind-variants";

export const stickyNoteSignedStyles = tv(
  {
    slots: {
      body: "flex min-w-0 flex-col gap-3",
      signature: "flex min-w-0 items-center gap-2 text-density-footnote text-note-ink/70",
      avatar: "size-6 text-caption2",
      name: "truncate",
    },
  },
  { twMerge: false },
);
