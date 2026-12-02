import { tv } from "tailwind-variants";

export enum HeaderLayout {
  Floating = "floating",
  Docked = "docked",
}

export const siteHeaderStyles = tv(
  {
    slots: {
      root: "sticky top-0 z-40 flex w-full justify-center",
      bar: "flex h-13 w-full items-center gap-2 text-foreground",
      brandLink: "inline-flex h-11 shrink-0 items-center rounded-control px-1 outline-none focus-visible:shadow-focus",
      brand: "inline-flex items-center gap-2 text-body font-semibold text-foreground",
      brandIcon: "size-7 shrink-0 drop-shadow-sm",
      links: "ms-auto hidden items-center gap-1 lg:flex",
      link: "hit-area relative inline-flex h-8 items-center rounded-full px-3 text-subheadline font-medium text-muted-foreground transition-colors duration-color outline-none hover:text-foreground focus-visible:shadow-focus data-current:bg-foreground/6 data-current:text-foreground",
      actions: "ms-auto flex items-center gap-1 lg:ms-2",
      wide: "hidden md:flex",
      search:
        "hit-area relative inline-flex size-11 shrink-0 press items-center justify-center gap-2 rounded-control text-muted-foreground outline-none hover:text-foreground focus-visible:shadow-focus md:h-control-small md:w-40 md:justify-start md:bg-foreground/5 md:px-3 md:hover:bg-foreground/7 xl:w-52",
      searchIcon: "size-5 shrink-0 md:size-4",
      searchLabel: "hidden flex-1 text-start text-density-subheadline md:block",
      searchKeys: "hidden md:inline-flex",
      lightIcon: "dark:hidden",
      darkIcon: "hidden dark:block",
      github:
        "hit-area relative inline-flex h-control-small shrink-0 press items-center gap-1.5 rounded-control px-2.5 text-subheadline font-medium text-foreground outline-none hover:bg-muted focus-visible:shadow-focus",
      githubMark: "size-4.5 shrink-0",
      githubStars: "text-muted-foreground tabular-nums",
      narrow: "flex lg:hidden",
      drawerLinks: "flex flex-col",
      drawerLink:
        "flex h-11 items-center rounded-field px-3 text-body font-medium text-foreground transition-colors duration-color outline-none hover:bg-muted focus-visible:shadow-focus data-current:bg-brand-soft data-current:text-brand-ink",
      drawerFooter: "flex-col",
    },
    variants: {
      layout: {
        [HeaderLayout.Floating]: {
          root: "pointer-events-none px-4 pt-2 md:px-6 md:pt-3",
          bar: "pointer-events-auto max-w-280 rounded-control edge glass pr-1.5 pl-3 shadow-glass",
        },
        [HeaderLayout.Docked]: {
          root: "border-b border-border bg-background",
          bar: "mx-auto max-w-(--fd-layout-width) px-4 md:px-6",
        },
      },
    },
    defaultVariants: {
      layout: HeaderLayout.Floating,
    },
  },
  { twMerge: false },
);
