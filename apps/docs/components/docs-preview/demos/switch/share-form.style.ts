import { tv } from "tailwind-variants";

export const switchShareFormStyles = tv(
  {
    slots: {
      form: "max-w-sm min-w-0",
      field: "w-full min-w-0 gap-1",
      label: "flex w-full min-w-0 justify-between gap-4",
      title: "min-w-0 wrap-break-word",
      footer: "flex min-w-0 flex-wrap items-center gap-3",
      status: "flex min-h-5 min-w-0 flex-1 items-start gap-2 text-density-footnote text-muted-foreground wrap-break-word",
      icon: "size-4 shrink-0 text-foreground",
    },
  },
  { twMerge: false },
);
