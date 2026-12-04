import { tv } from "tailwind-variants";

export const pocketCardLearningPathsStyles = tv(
  {
    slots: {
      root: "flex w-full max-w-3xl min-w-0 flex-wrap justify-center gap-4",
      link: "press rounded-surface outline-none squircle focus-visible:shadow-focus",
      hint: "sr-only",
    },
  },
  { twMerge: false },
);
