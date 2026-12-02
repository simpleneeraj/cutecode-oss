import { tv } from "tailwind-variants/lite";

export const deskStyles = tv(
  {
    slots: {
      root: "relative flex w-full max-w-90 flex-col gap-3.5 rounded-density-overlay bg-card p-4 text-foreground shadow-raised edge",
      head: "flex items-center gap-2.5 font-semibold text-subheadline",
      glyph: "grid size-7 place-items-center rounded-icon squircle bg-linear-to-b from-icon-top to-icon-bottom shadow-icon",
      glyphIcon: "size-4",
      stage:
        "relative flex min-h-43 items-end justify-between gap-4 rounded-field bg-linear-to-b from-secondary to-muted/60 p-4.5 text-foreground",
      add: "press hit-area absolute top-3 end-3 z-2 grid size-8 cursor-pointer place-items-center rounded-full bg-foreground/8 text-foreground outline-none transition-colors duration-fade hover:bg-foreground/12 focus-visible:shadow-focus",
      addIcon: "size-4.5",
      text: "flex min-w-0 flex-1 flex-col gap-1",
      title: "line-clamp-2 font-heading font-semibold text-title3",
      date: "truncate text-muted-foreground text-subheadline",
      flip: "relative shrink-0 perspective-normal",
      rings: "absolute inset-x-4 -top-2 z-2 flex justify-between",
      ring: "h-4.5 w-1.5 rounded-full bg-foreground/25",
      tile: "press relative grid h-18 w-16 cursor-pointer place-items-center rounded-icon squircle bg-linear-to-b from-icon-top to-icon-bottom font-semibold text-3xl text-foreground tracking-tight tabular-nums shadow-icon outline-none transform-3d after:absolute after:inset-x-0 after:top-1/2 after:h-px after:bg-foreground/10 focus-visible:shadow-focus",
      face: "absolute inset-0 grid place-items-center backface-hidden",
      faceLabel: "absolute top-1.5 font-bold text-caption2 text-muted-foreground tracking-wide",
      faceNumber: "pt-2.5",
    },
  },
  { twMerge: false },
);
