import { tv } from "tailwind-variants";

export const checkboxAddOnsStyles = tv(
  {
    slots: {
      root: "flex w-full max-w-sm min-w-0 flex-col gap-3",
      option:
        "flex w-full min-w-0 items-center gap-3 rounded-density-surface bg-card p-3 inset-ring inset-ring-border transition-colors has-data-checked:bg-brand/8 has-data-checked:inset-ring-brand",
      icon: "size-5 shrink-0 text-muted-foreground",
      text: "flex min-w-0 flex-1 flex-col gap-0.5",
      name: "truncate text-density-subheadline font-medium text-foreground",
      detail: "text-density-footnote font-normal text-muted-foreground",
      price: "shrink-0 text-density-subheadline font-normal text-foreground tabular-nums",
      total:
        "flex items-center justify-between gap-3 pt-1 text-density-body font-semibold text-foreground tabular-nums",
    },
  },
  { twMerge: false },
);
