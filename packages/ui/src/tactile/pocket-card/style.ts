import { tv } from "tailwind-variants";

import { Tone } from "../tone";

export const pocketChipTones = {
  [Tone.Neutral]: Tone.Gray,
  [Tone.Gray]: Tone.Gray,
  [Tone.Accent]: Tone.Accent,
};

export const pocketCardStyles = tv(
  {
    slots: {
      root: "relative flex w-65 max-w-full flex-col rounded-surface edge pb-8.5 shadow-rest squircle",
      face: "flex flex-col gap-2 rounded-surface edge bg-card px-4 pt-4 pb-3.5 text-card-foreground shadow-rest squircle",
      title: "text-title3 font-semibold",
      meta: "text-subheadline text-muted-foreground",
      chips: "flex flex-wrap gap-1.5 pt-0.5",
      caption: "absolute inset-x-0 bottom-2 truncate px-4 text-center text-caption1 font-semibold",
    },
    variants: {
      look: {
        [Tone.Neutral]: { root: "bg-secondary text-foreground" },
        [Tone.Gray]: { root: "bg-secondary text-foreground" },
        [Tone.Accent]: { root: "bg-brand bg-linear-to-b from-on-fill/22 to-transparent text-on-fill" },
      },
    },
    defaultVariants: {
      look: Tone.Neutral,
    },
  },
  { twMerge: false },
);
