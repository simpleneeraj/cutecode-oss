import { tv } from "tailwind-variants";

export const siteSearchStyles = tv(
  {
    slots: {
      list: "mx-1.5 rounded-density-surface bg-card p-1 inset-ring inset-ring-border",
      groupLabel: "px-2.5 pt-3 pb-1 text-footnote text-muted-foreground first:pt-1",
      row: "flex min-h-9 items-center gap-2.5 px-2.5 py-1.5 text-subheadline text-foreground",
      rowIcon: "size-4.5 shrink-0 text-muted-foreground",
      rowText: "truncate",
      footer: "flex items-center gap-2 bg-transparent px-4 py-3 text-footnote text-muted-foreground",
      key: "grid size-6 place-items-center rounded-chip bg-foreground/7",
      keyIcon: "size-3.5",
      empty: "flex flex-col gap-1 px-4 py-10 text-center text-footnote text-muted-foreground",
      emptyTitle: "text-subheadline font-medium text-foreground",
    },
    variants: {
      isPage: {
        true: {},
        false: { row: "ps-7 text-muted-foreground" },
      },
    },
  },
  { twMerge: false },
);
