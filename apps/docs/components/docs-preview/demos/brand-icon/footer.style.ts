import { tv } from "tailwind-variants";

export const brandIconFooterStyles = tv(
  {
    slots: {
      footer: "flex w-full max-w-xl min-w-0 flex-wrap items-center justify-between gap-4 border-t pt-4",
      text: "flex min-w-0 flex-col gap-1",
      name: "text-density-subheadline font-medium text-foreground",
      note: "text-density-footnote text-muted-foreground",
      links: "flex items-center gap-1",
    },
  },
  { twMerge: false },
);
