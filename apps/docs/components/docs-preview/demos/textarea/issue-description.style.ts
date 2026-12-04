import { tv } from "tailwind-variants";

export const textareaIssueDescriptionStyles = tv(
  {
    slots: {
      form: "max-w-sm min-w-0",
      field: "w-full min-w-0",
      footer: "flex min-w-0 flex-wrap items-center justify-end gap-2",
      status: "me-auto min-w-0 text-density-footnote text-muted-foreground",
    },
  },
  { twMerge: false },
);
