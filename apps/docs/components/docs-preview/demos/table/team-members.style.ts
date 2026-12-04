import { tv } from "tailwind-variants";

export const tableTeamMembersStyles = tv(
  {
    slots: {
      frame: "w-full min-w-0",
      person: "flex min-w-0 items-center gap-3",
      identity: "flex min-w-0 flex-col gap-1",
      name: "truncate font-medium",
      email: "truncate text-muted-foreground",
      status: "text-muted-foreground",
      actions: "text-end",
      hiddenLabel: "sr-only",
    },
  },
  { twMerge: false },
);
