import { tv } from "tailwind-variants";

export const selectPlanStyles = tv(
  {
    slots: {
      root: "flex w-full max-w-72 min-w-0 flex-col",
      option: "flex min-w-0 flex-col gap-0.5",
      name: "font-medium",
      description: "text-density-footnote text-muted-foreground",
    },
  },
  { twMerge: false },
);
