import { tv } from "tailwind-variants";

export const avatarCommentStyles = tv(
  {
    slots: {
      thread: "flex w-full max-w-sm flex-col gap-4",
      comment: "flex min-w-0 items-start gap-3",
      body: "flex min-w-0 flex-1 flex-col gap-1",
      header: "flex min-w-0 items-baseline gap-2",
      name: "truncate text-density-subheadline font-medium text-foreground",
      time: "shrink-0 text-density-footnote text-muted-foreground",
      text: "text-density-subheadline text-foreground wrap-break-word",
    },
  },
  { twMerge: false },
);
