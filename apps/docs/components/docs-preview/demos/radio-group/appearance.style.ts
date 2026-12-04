import { tv } from "tailwind-variants";

export const radioGroupAppearanceStyles = tv(
  {
    slots: {
      root: "flex w-full max-w-md min-w-0 flex-col gap-3",
      heading: "text-density-body font-semibold text-foreground",
      strip: "flex w-full min-w-0 snap-x flex-row gap-3 overflow-x-auto p-0.5",
      tile: "flex min-w-28 flex-1 snap-start flex-col items-stretch gap-3 rounded-density-control bg-card p-3 inset-ring inset-ring-border transition-colors has-data-checked:bg-brand/8 has-data-checked:inset-ring-brand",
      tileTop: "flex items-center justify-between gap-2",
      icon: "size-5 shrink-0 text-muted-foreground",
      name: "truncate text-density-subheadline font-medium text-foreground",
    },
  },
  { twMerge: false },
);
