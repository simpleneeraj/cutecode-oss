import { tv } from "tailwind-variants";

export const radioGroupPlanStyles = tv(
  {
    slots: {
      card: "w-full max-w-md min-w-0",
      group: "w-full min-w-0",
      option:
        "flex w-full min-w-0 items-center gap-3 rounded-density-control bg-card p-3 inset-ring inset-ring-border transition-colors has-data-checked:bg-brand/8 has-data-checked:inset-ring-brand",
      text: "flex min-w-0 flex-1 flex-col gap-0.5",
      nameRow: "flex min-w-0 items-center gap-2",
      name: "truncate text-density-subheadline font-medium text-foreground",
      detail: "text-density-footnote font-normal text-muted-foreground",
      price: "shrink-0 text-density-subheadline font-normal text-foreground tabular-nums",
      footer: "justify-end",
    },
  },
  { twMerge: false },
);
