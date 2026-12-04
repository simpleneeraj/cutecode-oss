import { tv } from "tailwind-variants";

export const avatarStackSharedDocumentStyles = tv(
  {
    slots: {
      card: "w-full max-w-sm min-w-0",
      panel: "flex flex-col gap-4",
      document: "flex min-w-0 items-center gap-3",
      icon: "size-5 shrink-0 text-muted-foreground",
      details: "flex min-w-0 flex-col",
      title: "truncate text-density-subheadline font-medium text-foreground",
      meta: "truncate text-density-footnote text-muted-foreground",
      sharing: "flex min-w-0 items-center gap-3",
      editors: "min-w-0 flex-1 text-density-footnote text-muted-foreground wrap-break-word",
      share: "shrink-0",
    },
  },
  { twMerge: false },
);
