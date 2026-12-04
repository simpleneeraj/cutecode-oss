import { tv } from "tailwind-variants";

export const textareaCommentStyles = tv(
  {
    slots: {
      thread: "flex w-full max-w-sm min-w-0 flex-col gap-4",
      comment: "flex min-w-0 items-start gap-3",
      body: "flex min-w-0 flex-1 flex-col gap-1",
      header: "flex min-w-0 items-baseline gap-2",
      name: "truncate text-density-subheadline font-medium text-foreground",
      time: "shrink-0 text-density-footnote text-muted-foreground",
      text: "text-density-subheadline text-foreground wrap-break-word whitespace-pre-wrap",
      composer: "flex min-w-0 flex-1 flex-col gap-2",
      footer: "flex min-w-0 items-center justify-end gap-3",
      hint: "inline-flex items-center gap-1.5 text-density-footnote text-muted-foreground max-sm:hidden",
    },
  },
  { twMerge: false },
);
