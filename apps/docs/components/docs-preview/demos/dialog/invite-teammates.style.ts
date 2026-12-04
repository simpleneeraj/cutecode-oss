import { tv } from "tailwind-variants";

export const dialogInviteTeammatesStyles = tv(
  {
    slots: {
      panel: "flex flex-col gap-6",
      form: "flex flex-col gap-2",
      field: "w-full",
      row: "flex w-full min-w-0 flex-col gap-2 sm:flex-row",
      group: "w-full min-w-0 flex-1",
      role: "min-w-28 shrink-0",
      list: "flex flex-col gap-3",
      invite: "flex min-w-0 items-center gap-3",
      avatar: "size-8",
      email: "min-w-0 flex-1 truncate",
      empty: "text-density-subheadline text-muted-foreground",
    },
  },
  { twMerge: false },
);
