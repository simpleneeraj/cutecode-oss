import { tv } from "tailwind-variants";

export const notificationShowPreviewsStyles = tv(
  {
    slots: {
      panel: "flex w-full max-w-90 min-w-0 flex-col gap-4",
      row: "w-full flex-row items-center justify-between gap-4",
      text: "flex min-w-0 flex-col gap-1",
    },
  },
  { twMerge: false },
);
