import { tv } from "tailwind-variants";

export const skeletonProductsStyles = tv(
  {
    slots: {
      shelf: "flex w-full max-w-md min-w-0 flex-col gap-3",
      header: "flex min-w-0 items-baseline justify-between gap-3",
      title: "truncate text-density-body font-semibold text-foreground",
      status: "shrink-0 text-density-footnote text-muted-foreground",
      grid: "grid grid-cols-2 gap-4",
      product: "flex min-w-0 flex-col gap-2",
      image: "aspect-square w-full rounded-density-surface",
      name: "h-3.5 w-3/4",
      price: "h-3.5 w-1/3",
    },
  },
  { twMerge: false },
);
