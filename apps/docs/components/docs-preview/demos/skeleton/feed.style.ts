import { tv } from "tailwind-variants";

export const skeletonFeedStyles = tv(
  {
    slots: {
      feed: "flex w-full max-w-sm min-w-0 flex-col gap-4",
      title: "text-density-body font-semibold text-foreground",
      post: "flex min-w-0 flex-col gap-3 rounded-density-surface edge bg-card p-4 shadow-rest",
      header: "flex min-w-0 items-center gap-3",
      avatar: "size-10 shrink-0 rounded-full",
      meta: "flex min-w-0 flex-1 flex-col gap-1.5",
      name: "h-3.5 w-32 max-w-full",
      time: "h-3 w-16",
      body: "flex flex-col gap-2",
      lineFull: "h-3.5 w-full",
      lineShort: "h-3.5 w-3/4",
      media: "aspect-video w-full rounded-density-control",
    },
  },
  { twMerge: false },
);
