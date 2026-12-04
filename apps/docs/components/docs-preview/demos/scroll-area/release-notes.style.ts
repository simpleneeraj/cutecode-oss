import { tv } from "tailwind-variants";

export const scrollAreaReleaseNotesStyles = tv(
  {
    slots: {
      card: "w-full max-w-sm min-w-0",
      body: "h-72 border-t border-border",
      list: "flex flex-col gap-5 p-6",
      release: "flex flex-col gap-1.5",
      meta: "flex items-center gap-2 text-density-footnote text-muted-foreground",
      title: "font-medium text-foreground",
      summary: "text-density-subheadline text-muted-foreground",
    },
  },
  { twMerge: false },
);
