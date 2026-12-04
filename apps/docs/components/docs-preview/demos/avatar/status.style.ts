import { tv } from "tailwind-variants";

export enum Presence {
  Online = "online",
  Away = "away",
  Offline = "offline",
}

export const avatarStatusStyles = tv(
  {
    slots: {
      list: "flex w-full max-w-xs flex-col gap-3",
      row: "flex min-w-0 items-center gap-3",
      frame: "relative inline-flex shrink-0",
      dot: "absolute end-0 bottom-0 size-2.5 rounded-full ring-2 ring-card",
      name: "min-w-0 flex-1 truncate text-density-subheadline font-medium text-foreground",
      label: "shrink-0 text-density-footnote text-muted-foreground",
    },
    variants: {
      presence: {
        [Presence.Online]: { dot: "bg-success" },
        [Presence.Away]: { dot: "bg-warning" },
        [Presence.Offline]: { dot: "bg-muted-foreground" },
      },
    },
  },
  { twMerge: false },
);
