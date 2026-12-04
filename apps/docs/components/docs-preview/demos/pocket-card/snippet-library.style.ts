import { tv } from "tailwind-variants";

export const pocketCardSnippetLibraryStyles = tv(
  {
    slots: {
      root: "flex w-full max-w-xl min-w-0 flex-col gap-3",
      header: "flex min-w-0 flex-col",
      title: "truncate text-title3 font-semibold text-foreground",
      detail: "text-footnote text-muted-foreground",
      strip: "-mx-4 flex snap-x gap-4 overflow-x-auto px-4 pt-1 pb-2",
      collection: "relative shrink-0 snap-start",
      select: "absolute inset-0 rounded-surface outline-none squircle focus-visible:shadow-focus",
      status: "min-h-5 text-footnote text-muted-foreground",
    },
  },
  { twMerge: false },
);
