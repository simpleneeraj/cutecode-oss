import { tv } from "tailwind-variants";

export const windowSignInStyles = tv(
  {
    slots: {
      frame: "flex w-full max-w-sm min-w-0",
      form: "flex w-full min-w-0 flex-col gap-4",
      heading: "flex min-w-0 flex-col gap-1",
      title: "text-density-body font-semibold wrap-break-word",
      subtitle: "text-density-footnote text-muted-foreground wrap-break-word",
      field: "w-full",
      status: "flex min-w-0 items-start gap-2 text-density-footnote text-muted-foreground wrap-break-word",
      icon: "size-4 shrink-0 text-foreground",
    },
  },
  { twMerge: false },
);
