import { tv } from "tailwind-variants";

export const radioGroupCancelReasonStyles = tv(
  {
    slots: {
      form: "max-w-sm min-w-0",
      field: "w-full min-w-0",
      option: "min-w-0 items-start",
      status: "flex min-h-5 min-w-0 items-start gap-2 text-density-footnote wrap-break-word text-muted-foreground",
      icon: "size-4 shrink-0 text-foreground",
    },
  },
  { twMerge: false },
);
