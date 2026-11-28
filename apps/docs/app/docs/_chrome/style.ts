import { tv } from "tailwind-variants";

export const chromeStyles = tv(
  {
    slots: {
      iconButton:
        "press relative hit-area inline-flex size-11 shrink-0 items-center justify-center rounded-control text-foreground hover:bg-muted",
      icon: "size-5.5",
      searchField:
        "press inline-flex h-field w-full items-center gap-2 rounded-density-field edge bg-card px-3 text-start text-density-subheadline text-muted-foreground shadow-rest hover:text-foreground",
      searchIcon: "size-4 shrink-0",
      searchLabel: "flex-1 truncate",
      breadcrumb: "-mb-1 flex min-w-0 items-center gap-1.5 text-footnote text-muted-foreground",
      crumb: "truncate last:font-medium last:text-foreground",
      crumbLink: "truncate rounded-sm outline-none last:font-medium last:text-foreground hover:text-foreground focus-visible:shadow-focus",
      crumbIcon: "size-3 shrink-0 opacity-60",
      pager: "mt-10 grid grid-cols-1 gap-3 border-t border-border pt-8 sm:grid-cols-2",
      pagerCard:
        "press edge squircle flex min-h-11 flex-col gap-1 rounded-surface bg-card px-4 py-3.5 shadow-rest outline-none hover:shadow-raised focus-visible:shadow-focus",
      pagerNext: "sm:col-start-2 sm:items-end sm:text-end",
      pagerLabel: "inline-flex items-center gap-1 text-footnote text-muted-foreground",
      pagerIcon: "size-3.5 shrink-0",
      pagerTitle: "text-body font-semibold text-foreground",
      links: "not-prose -mt-1 mb-6 flex flex-wrap gap-2",
      link: "press relative hit-area inline-flex h-8 items-center gap-1.5 rounded-control edge bg-card px-3 text-footnote font-medium text-foreground shadow-rest outline-none hover:bg-accent focus-visible:shadow-focus",
      linkIcon: "size-4 text-muted-foreground",
    },
  },
  { twMerge: false },
);
