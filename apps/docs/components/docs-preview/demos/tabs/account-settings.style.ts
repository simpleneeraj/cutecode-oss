import { tv } from "tailwind-variants";

export const tabsAccountSettingsStyles = tv(
  {
    slots: {
      root: "w-full max-w-md min-w-0",
      list: "w-full",
      panel: "flex min-w-0 flex-col gap-4 rounded-density-surface edge bg-card p-4",
      field: "w-full",
      row: "w-full min-w-0 gap-1",
      label: "flex w-full min-w-0 justify-between gap-4",
      title: "min-w-0 wrap-break-word",
      planName: "text-density-headline font-semibold",
      planDetail: "text-density-footnote text-muted-foreground wrap-break-word",
    },
  },
  { twMerge: false },
);
