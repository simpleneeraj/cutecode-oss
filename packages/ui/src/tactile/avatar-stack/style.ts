import { tv } from "tailwind-variants";

import { Tone } from "../tone";

const neutralFace = "bg-secondary text-foreground";

export const avatarStackStyles = tv(
  {
    slots: {
      root: "inline-flex items-center",
      avatar: "size-9 ring-2 ring-card not-first:-ms-1",
    },
  },
  { twMerge: false },
);

export const avatarStackFallbackStyles = tv(
  {
    base: "text-density-caption font-medium tracking-tight",
    variants: {
      look: {
        [Tone.Neutral]: neutralFace,
        [Tone.Gray]: neutralFace,
        [Tone.Accent]: "bg-brand-soft text-brand-ink",
      },
    },
    defaultVariants: {
      look: Tone.Neutral,
    },
  },
  { twMerge: false },
);
