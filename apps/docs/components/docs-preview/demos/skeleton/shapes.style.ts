import { tv } from "tailwind-variants";

export const skeletonShapesStyles = tv(
  {
    slots: {
      circle: "size-10 rounded-full",
      line: "h-3 w-40",
      block: "h-24 w-40 rounded-density-surface",
    },
  },
  { twMerge: false },
);
