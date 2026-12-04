import { tv } from "tailwind-variants";

export const previewCardDependenciesStyles = tv(
  {
    slots: {
      list: "flex w-full max-w-xs flex-col gap-1",
      heading: "text-density-footnote font-medium text-muted-foreground",
      row: "flex min-w-0 items-center justify-between gap-3 py-1",
      trigger:
        "truncate rounded-density-control-inner font-mono text-density-subheadline text-foreground underline decoration-border underline-offset-4 outline-none focus-visible:shadow-focus",
      version: "shrink-0 font-mono text-density-footnote text-muted-foreground tabular-nums",
      popup: "w-72",
      name: "truncate font-mono font-medium text-foreground",
      description: "text-muted-foreground",
      details: "flex flex-wrap gap-x-4 gap-y-1 text-density-footnote text-muted-foreground",
      detail: "flex items-center gap-1",
      icon: "size-4 shrink-0",
    },
  },
  { twMerge: false },
);
