import { tv } from "tailwind-variants";

export const stickyNoteDesignReviewStyles = tv(
  {
    slots: {
      root: "flex w-full max-w-sm min-w-0 flex-col",
      mockup:
        "flex aspect-video w-full items-center justify-center rounded-density-surface bg-muted text-muted-foreground",
      icon: "size-8",
      note: "me-3 -mt-12 self-end",
    },
  },
  { twMerge: false },
);
