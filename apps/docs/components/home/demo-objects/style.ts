import { tv } from "tailwind-variants";

export const ticketFaceStyles = tv(
  {
    slots: {
      label: "text-caption2 font-semibold tracking-wider text-muted-foreground uppercase",
      name: "font-heading text-title3 font-semibold text-foreground",
      when: "text-footnote text-muted-foreground",
      seats: "flex gap-4",
      seat: "flex flex-col",
      seatLabel: "text-caption2 font-semibold tracking-wider text-muted-foreground uppercase",
      seatValue: "text-body font-semibold text-foreground tabular-nums",
    },
  },
  { twMerge: false },
);
