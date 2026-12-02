import { tv } from "tailwind-variants";

export const tabBarStyles = tv(
  {
    slots: {
      root: "inline-flex max-w-full items-center gap-0.5 rounded-control edge glass p-1 text-foreground shadow-glass",
      tab: "relative flex h-12 min-w-16 flex-auto press flex-col items-center justify-center gap-0.5 rounded-control px-2 text-density-caption font-medium text-muted-foreground transition-colors duration-fade outline-none hover:text-foreground focus-visible:shadow-focus data-current:bg-foreground/10 data-current:font-semibold data-current:text-foreground sm:h-10",
      icon: "size-5.5 shrink-0 sm:size-5",
      label: "max-w-full truncate",
    },
  },
  { twMerge: false },
);
