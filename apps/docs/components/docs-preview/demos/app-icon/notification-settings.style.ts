import { tv } from "tailwind-variants";

export const appIconNotificationSettingsStyles = tv(
  {
    slots: {
      root: "flex w-full max-w-md min-w-0 flex-col gap-2",
      heading: "px-3 text-density-footnote text-muted-foreground",
      rows: "flex flex-col divide-y divide-border rounded-density-surface edge bg-card",
      row: "flex w-full min-w-0 flex-row items-center gap-3 px-3 py-2.5",
      text: "flex min-w-0 flex-1 flex-col",
      description: "wrap-break-word",
    },
  },
  { twMerge: false },
);
