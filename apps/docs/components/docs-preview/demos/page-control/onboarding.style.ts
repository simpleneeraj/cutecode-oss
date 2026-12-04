import { tv } from "tailwind-variants";

export const pageControlOnboardingStyles = tv(
  {
    slots: {
      root: "flex w-full max-w-sm min-w-0 flex-col items-center gap-6 rounded-density-surface bg-card p-6 edge shadow-rest",
      step: "flex min-w-0 flex-col items-center gap-3 text-center",
      badge: "flex size-12 items-center justify-center rounded-full bg-secondary text-foreground",
      icon: "size-6",
      title: "text-density-body font-semibold text-foreground",
      body: "text-density-subheadline text-muted-foreground",
      footer: "flex w-full min-w-0 items-center justify-between gap-2",
    },
  },
  { twMerge: false },
);
