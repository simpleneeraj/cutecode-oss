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
      brand: "inline-flex items-center gap-2 font-semibold text-body text-foreground",
      links: "hidden flex-1 items-center justify-center gap-0.5 lg:flex",
      link: "inline-flex h-11 items-center rounded-control px-3 font-medium text-muted-foreground text-subheadline outline-none transition-colors duration-color hover:text-foreground focus-visible:shadow-focus data-current:font-semibold data-current:text-brand-ink",
      actions: "ml-auto flex items-center gap-1",
      wide: "hidden md:flex",
      extraWide: "hidden xl:flex",
      search:
        "press relative hit-area inline-flex size-11 shrink-0 items-center justify-center gap-2 rounded-control text-muted-foreground outline-none hover:text-foreground focus-visible:shadow-focus md:h-control-small md:w-40 md:justify-start xl:w-52 md:edge md:bg-card md:px-3 md:shadow-rest",
      searchIcon: "size-5 shrink-0 md:size-4",
      searchLabel: "hidden flex-1 text-start text-density-subheadline md:block",
      searchKeys: "hidden md:inline-flex",
      lightIcon: "dark:hidden",
      darkIcon: "hidden dark:block",
      github:
        "press relative hit-area inline-flex h-control-small shrink-0 items-center gap-1.5 rounded-control px-2.5 font-medium text-foreground text-subheadline outline-none hover:bg-muted focus-visible:shadow-focus",
      githubMark: "size-4.5 shrink-0",
      githubStars: "text-muted-foreground tabular-nums",
      narrow: "flex lg:hidden",
      drawerLinks: "flex flex-col",
      drawerLink:
        "flex h-11 items-center rounded-field px-3 font-medium text-body text-foreground outline-none transition-colors duration-color hover:bg-muted focus-visible:shadow-focus data-current:bg-brand-soft data-current:text-brand-ink",
      drawerFooter: "flex-col",
    },
    variants: {
      layout: {
        [HeaderLayout.Floating]: {
          root: "pointer-events-none px-4 pt-2 md:px-6 md:pt-3",
          bar: "glass pointer-events-auto max-w-280 rounded-control edge pr-1.5 pl-3 shadow-glass",
        },
        [HeaderLayout.Docked]: {
          root: "glass border-b border-border",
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
