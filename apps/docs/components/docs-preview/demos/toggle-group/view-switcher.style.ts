import { tv } from "tailwind-variants";

export const toggleGroupViewSwitcherStyles = tv(
  {
    slots: {
      card: "w-full max-w-sm min-w-0",
      projects: "min-w-0",
      project: "flex min-w-0 rounded-density-control bg-secondary p-3",
      name: "min-w-0 truncate text-density-body font-medium text-foreground",
      updated: "min-w-0 truncate text-density-footnote text-muted-foreground",
    },
    variants: {
      layout: {
        list: {
          projects: "flex flex-col gap-2",
          project: "items-center justify-between gap-4",
        },
        grid: {
          projects: "grid grid-cols-2 gap-2",
          project: "flex-col gap-1",
        },
      },
    },
  },
  { twMerge: false },
);
