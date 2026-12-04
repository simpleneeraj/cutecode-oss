import { tv } from "tailwind-variants";

export const brandIconSignInStyles = tv(
  {
    slots: {
      card: "w-full max-w-sm min-w-0",
      panel: "flex flex-col gap-4",
      divider: "flex items-center gap-3",
      line: "flex-1",
      dividerText: "shrink-0 text-density-footnote text-muted-foreground",
      providers: "grid grid-cols-3 gap-2",
    },
  },
  { twMerge: false },
);
