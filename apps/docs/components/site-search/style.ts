import { tv } from "tailwind-variants";

export const siteSearchStyles = tv(
  {
    slots: {
      page: "flex flex-col gap-0.5",
      crumbs: "text-caption1 text-muted-foreground",
      pageText: "flex min-w-0 flex-col gap-0.5",
      title: "font-medium text-foreground",
      description: "line-clamp-1 text-footnote text-muted-foreground empty:hidden",
      section: "*:last:line-clamp-2",
      empty: "flex flex-col gap-1 px-4 py-10 text-center text-footnote text-muted-foreground",
      emptyTitle: "font-medium text-foreground text-subheadline",
    },
  },
  { twMerge: false },
);
