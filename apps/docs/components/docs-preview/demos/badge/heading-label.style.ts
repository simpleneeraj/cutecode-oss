import { tv } from "tailwind-variants";

export const badgeHeadingLabelStyles = tv(
  {
    slots: {
      list: "flex w-full max-w-sm min-w-0 flex-col gap-4",
      feature: "flex min-w-0 flex-col gap-1",
      titleRow: "flex min-w-0 flex-wrap items-center gap-2",
      title: "text-density-callout font-semibold",
      description: "text-density-subheadline text-muted-foreground",
    },
  },
  { twMerge: false },
);
