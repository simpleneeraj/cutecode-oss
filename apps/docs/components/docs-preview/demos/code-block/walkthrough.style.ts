import { tv } from "tailwind-variants";

export const codeBlockWalkthroughStyles = tv(
  {
    slots: {
      root: "flex w-full max-w-135 min-w-0 flex-col gap-4",
      step: "flex min-w-0 flex-col gap-1",
      count: "text-density-footnote text-muted-foreground",
      title: "text-density-headline",
      detail: "text-density-subheadline text-muted-foreground",
      actions: "flex justify-end gap-2",
    },
  },
  { twMerge: false },
);
