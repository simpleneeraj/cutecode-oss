import { tv } from "tailwind-variants";

export const brandIconStyles = tv(
  {
    slots: {
      root: "size-full",
      tileTop: "text-popover",
      tileBottom: "text-muted dark:text-background",
      tileRim: "fill-none stroke-foreground/10",
      shadowStop: "text-foreground dark:text-background",
      backCard: "fill-primary",
      backRim: "fill-none stroke-primary-foreground/25",
      glassCard: "fill-foreground/10 dark:fill-foreground/14",
      glassRim: "fill-none stroke-foreground/20",
      frontCard: "fill-card dark:fill-muted",
      frontRim: "fill-none stroke-foreground/10 dark:stroke-foreground/16",
      strongLine: "fill-muted-foreground/45",
      softLine: "fill-muted-foreground/25",
      accent: "fill-primary",
      accentInk: "fill-primary-foreground",
      ink: "fill-foreground",
      inkLabel: "fill-background/90",
      inkLabelSoft: "fill-background/35",
      cell: "fill-muted-foreground/30",
    },
  },
  { twMerge: false },
);
