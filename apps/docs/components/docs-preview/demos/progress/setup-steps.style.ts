import { tv } from "tailwind-variants";

export const progressSetupStepsStyles = tv(
  {
    slots: {
      root: "flex w-full max-w-sm min-w-0 flex-col gap-5",
      top: "flex min-w-0 items-baseline justify-between gap-3",
      value: "shrink-0 text-density-footnote text-muted-foreground",
      body: "flex min-w-0 flex-col gap-1",
      title: "text-density-body font-semibold text-foreground",
      hint: "text-density-footnote text-muted-foreground",
      actions: "flex items-center justify-end gap-2",
    },
  },
  { twMerge: false },
);
