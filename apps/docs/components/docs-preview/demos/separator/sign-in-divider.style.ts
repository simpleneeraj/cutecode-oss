import { tv } from "tailwind-variants";

export const separatorSignInDividerStyles = tv(
  {
    slots: {
      card: "w-full max-w-sm min-w-0",
      panel: "flex flex-col gap-4",
      wide: "w-full",
      divider: "flex items-center gap-3",
      dividerLabel: "shrink-0 text-density-footnote text-muted-foreground",
      line: "flex-1",
      status: "min-h-4.5 text-center text-density-footnote text-success-foreground sm:min-h-4",
    },
  },
  { twMerge: false },
);
