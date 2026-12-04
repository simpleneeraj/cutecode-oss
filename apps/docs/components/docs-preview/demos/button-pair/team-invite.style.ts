import { tv } from "tailwind-variants";

export const buttonPairTeamInviteStyles = tv(
  {
    slots: {
      card: "w-full max-w-sm min-w-0",
      header: "flex flex-row items-center gap-3",
      text: "flex min-w-0 flex-col gap-1",
      panel: "flex flex-col items-start gap-3",
      status: "text-sm text-muted-foreground",
    },
  },
  { twMerge: false },
);
