import { tv } from "tailwind-variants";

export const previewCardUserStyles = tv(
  {
    slots: {
      line: "max-w-80 text-density-body text-muted-foreground",
      trigger:
        "rounded-density-control-inner font-medium text-foreground underline decoration-border underline-offset-4 outline-none focus-visible:shadow-focus",
      popup: "w-72 gap-3",
      header: "flex min-w-0 items-start gap-3",
      avatar: "size-10 text-footnote",
      identity: "flex min-w-0 flex-1 flex-col",
      name: "truncate font-medium text-foreground",
      handle: "truncate text-density-footnote text-muted-foreground",
      bio: "text-foreground",
      details: "flex flex-wrap gap-x-4 gap-y-1 text-density-footnote text-muted-foreground",
      detail: "flex items-center gap-1",
      icon: "size-4 shrink-0",
    },
  },
  { twMerge: false },
);
