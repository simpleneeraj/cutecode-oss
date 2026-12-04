import { tv } from "tailwind-variants";

export const sheetNavigationStyles = tv(
  {
    slots: {
      root: "flex min-w-0 items-center gap-3",
      current: "truncate text-density-subheadline text-muted-foreground",
      list: "flex flex-col gap-1",
      item: "flex min-h-11 w-full items-center gap-3 rounded-item px-3 text-start text-density-body text-foreground outline-none hover:bg-foreground/8 focus-visible:shadow-focus aria-[current=page]:bg-foreground/8 aria-[current=page]:font-semibold [&_svg]:size-5 [&_svg]:shrink-0",
      label: "min-w-0 flex-1 truncate",
      footer: "flex-row items-center sm:justify-between",
      account: "flex min-w-0 flex-1 items-center gap-3",
      person: "flex min-w-0 flex-col",
      name: "truncate text-density-subheadline font-medium",
      email: "truncate text-density-footnote text-muted-foreground",
    },
  },
  { twMerge: false },
);
