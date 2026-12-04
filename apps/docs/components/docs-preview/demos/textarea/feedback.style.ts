import { tv } from "tailwind-variants";

export const textareaFeedbackStyles = tv(
  {
    slots: {
      form: "w-full max-w-sm min-w-0",
      question: "flex min-w-0 flex-wrap items-center justify-between gap-3",
      title: "text-density-subheadline font-medium text-foreground",
      field: "w-full min-w-0",
      footer: "flex min-w-0 flex-wrap items-center justify-between gap-3",
      status: "min-w-0 text-density-footnote text-muted-foreground wrap-break-word",
    },
  },
  { twMerge: false },
);
