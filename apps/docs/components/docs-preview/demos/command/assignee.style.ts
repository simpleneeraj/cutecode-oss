import { tv } from "tailwind-variants";

export const commandAssigneeStyles = tv(
  {
    slots: {
      frame: "flex h-80 w-full max-w-sm flex-col overflow-hidden rounded-density-surface edge bg-popover shadow-rest",
      avatar: "size-6",
      name: "min-w-0 flex-1 truncate",
      role: "text-density-footnote text-muted-foreground max-sm:hidden",
      check: "text-primary",
      summary: "min-w-0 truncate",
    },
  },
  { twMerge: false },
);
