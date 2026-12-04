import { tv } from "tailwind-variants";

export const switchSecurityCardStyles = tv(
  {
    slots: {
      list: "flex w-full max-w-md min-w-0 flex-col gap-3",
      field: "w-full min-w-0",
      card: "flex w-full min-w-0 items-start gap-3 rounded-density-surface bg-card p-4 inset-ring inset-ring-border transition-colors has-data-checked:bg-brand/8 has-data-checked:inset-ring-brand motion-reduce:transition-none",
      icon: "size-5 shrink-0 text-muted-foreground",
      text: "flex min-w-0 flex-1 flex-col gap-1",
      title: "wrap-break-word",
      description: "font-normal wrap-break-word text-density-footnote text-muted-foreground",
    },
  },
  { twMerge: false },
);
