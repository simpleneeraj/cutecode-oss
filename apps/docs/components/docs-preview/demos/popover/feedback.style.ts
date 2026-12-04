import { tv } from "tailwind-variants";

export const popoverFeedbackStyles = tv(
  {
    slots: {
      panel: "flex w-72 max-w-full min-w-0 flex-col gap-4",
      header: "flex flex-col gap-2",
      footer: "flex items-center justify-end gap-2",
    },
  },
  { twMerge: false },
);
