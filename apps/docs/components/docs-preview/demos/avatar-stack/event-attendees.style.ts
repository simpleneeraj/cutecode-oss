import { tv } from "tailwind-variants";

export const avatarStackEventAttendeesStyles = tv(
  {
    slots: {
      card: "w-full max-w-sm min-w-0",
      when: "flex min-w-0 items-center gap-2",
      icon: "size-4 shrink-0",
      attendees: "flex min-w-0 items-center gap-3",
      count: "min-w-0 text-density-footnote text-muted-foreground tabular-nums wrap-break-word",
      reply: "w-full",
    },
  },
  { twMerge: false },
);
