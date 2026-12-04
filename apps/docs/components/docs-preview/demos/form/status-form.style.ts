import { tv } from "tailwind-variants";

export const formStatusStyles = tv(
  {
    slots: {
      form: "max-w-sm min-w-0",
      field: "w-full min-w-0",
      status: "flex min-h-5 min-w-0 items-start gap-2 text-density-footnote text-muted-foreground wrap-break-word",
      icon: "size-4 shrink-0 text-foreground",
    },
  },
  { twMerge: false },
);
