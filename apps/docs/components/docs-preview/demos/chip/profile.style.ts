import { tv } from "tailwind-variants";

export const chipProfileStyles = tv(
  {
    slots: {
      card: "w-full max-w-sm min-w-0",
      person: "flex min-w-0 items-center gap-3",
      name: "flex min-w-0 flex-col gap-1",
      title: "truncate",
      role: "truncate",
      section: "flex flex-col items-start gap-2",
      heading: "text-density-footnote font-medium text-muted-foreground",
      chips: "flex flex-wrap gap-2",
    },
  },
  { twMerge: false },
);
