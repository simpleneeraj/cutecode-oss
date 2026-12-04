import { tv } from "tailwind-variants";

export const appIconShareSheetStyles = tv(
  {
    slots: {
      root: "flex w-full max-w-sm min-w-0 flex-col gap-4 rounded-density-surface edge bg-card p-4",
      header: "flex min-w-0 flex-col",
      title: "text-density-headline truncate font-semibold",
      detail: "text-density-footnote text-muted-foreground",
      strip: "-mx-4 flex snap-x gap-4 overflow-x-auto px-4 pb-1",
      target:
        "flex w-16 shrink-0 press snap-start flex-col items-center gap-1.5 rounded-control outline-none focus-visible:shadow-focus",
      name: "w-full truncate text-center text-density-caption text-foreground",
      footer: "flex min-w-0 flex-col gap-2",
      status: "min-h-5 text-density-footnote text-muted-foreground",
    },
  },
  { twMerge: false },
);
