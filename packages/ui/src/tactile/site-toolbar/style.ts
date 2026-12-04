import { tv } from "tailwind-variants";

export const siteToolbarStyles = tv(
  {
    slots: {
      root: "flex h-12 w-full items-center gap-3 rounded-density-surface edge glass ps-2.5 pe-2 text-foreground shadow-glass sm:h-11 md:gap-5 md:ps-3.5 md:pe-1.5",
      brand:
        "relative inline-flex h-control-medium shrink-0 press items-center gap-2 rounded-control text-density-body font-medium outline-none focus-visible:shadow-focus",
      links: "mx-auto hidden items-center gap-1 md:flex",
      link: "hit-area relative inline-flex h-control-medium press items-center gap-1.5 rounded-control px-control-inset-medium text-density-body font-medium text-muted-foreground outline-none hover:bg-foreground/6 hover:text-foreground focus-visible:shadow-focus data-current:bg-foreground/8 data-current:text-foreground",
      actions: "ms-auto flex shrink-0 items-center gap-1.5 md:ms-0",
    },
  },
  { twMerge: false },
);
