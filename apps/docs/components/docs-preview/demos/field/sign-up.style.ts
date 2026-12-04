import { tv } from "tailwind-variants";

export const fieldSignUpStyles = tv(
  {
    slots: {
      form: "max-w-sm min-w-0",
      field: "w-full",
      status: "flex min-w-0 items-start gap-2 text-density-footnote text-muted-foreground wrap-break-word",
      icon: "size-4 shrink-0 text-foreground",
    },
  },
  { twMerge: false },
);
