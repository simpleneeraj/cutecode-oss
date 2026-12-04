import { tv } from "tailwind-variants";

export const drawerActionSheetStyles = tv(
  {
    slots: {
      root: "flex w-full max-w-sm min-w-0 flex-col gap-2",
      file: "flex min-w-0 items-center gap-3 rounded-control bg-card p-2 ps-3 shadow-rest",
      fileIcon: "size-5 shrink-0 text-muted-foreground",
      fileText: "flex min-w-0 flex-1 flex-col",
      fileName: "truncate text-density-subheadline font-medium text-foreground",
      fileMeta: "truncate text-density-footnote text-muted-foreground",
      status: "min-h-5 px-3 text-density-footnote text-muted-foreground",
    },
  },
  { twMerge: false },
);
