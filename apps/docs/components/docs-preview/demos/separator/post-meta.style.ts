import { tv } from "tailwind-variants";

export const separatorPostMetaStyles = tv(
  {
    slots: {
      article: "flex w-full max-w-md min-w-0 flex-col gap-2",
      title: "text-density-headline font-medium",
      meta: "flex min-w-0 flex-wrap items-center gap-x-3 gap-y-1 text-density-footnote text-muted-foreground",
      item: "flex min-w-0 items-center gap-1.5",
      icon: "size-4 shrink-0",
      line: "h-4",
    },
  },
  { twMerge: false },
);
