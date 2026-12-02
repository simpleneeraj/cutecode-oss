import { tv } from "tailwind-variants";

export const chromeStyles = tv(
  {
    slots: {
      menuTrigger:
        "press relative hit-area inline-flex size-11 shrink-0 items-center justify-center rounded-control text-foreground hover:bg-muted md:hidden",
      icon: "size-5.5",
      breadcrumb: "-mb-1 flex min-w-0 items-center gap-1.5 text-footnote text-muted-foreground",
      crumb: "truncate last:font-medium last:text-foreground",
      crumbLink: "truncate rounded-chip-half outline-none last:font-medium last:text-foreground hover:text-foreground focus-visible:shadow-focus",
      crumbIcon: "size-3 shrink-0 opacity-60",
      pager: "mt-10 grid grid-cols-1 gap-3 border-t border-border pt-8 sm:grid-cols-2",
      pagerCard:
        "press squircle flex min-h-11 flex-col gap-1 rounded-surface bg-foreground/4 px-4 py-3.5 outline-none transition-colors duration-fade hover:bg-foreground/7 focus-visible:shadow-focus",
      pagerNext: "sm:col-start-2 sm:items-end sm:text-end",
      pagerLabel: "inline-flex items-center gap-1 text-footnote text-muted-foreground",
      pagerIcon: "size-3.5 shrink-0",
      pagerTitle: "text-body font-semibold text-foreground",
      links: "not-prose -mt-1 mb-6 flex flex-wrap gap-2",
      link: "press relative hit-area inline-flex h-8 items-center gap-1.5 rounded-control bg-foreground/4 px-3 text-footnote font-medium text-foreground outline-none transition-colors duration-fade hover:bg-foreground/7 focus-visible:shadow-focus",
      linkIcon: "size-4 text-muted-foreground",
    },
  },
  { twMerge: false },
);
