import { tv } from "tailwind-variants";

export const fieldSettingsRowStyles = tv(
  {
    slots: {
      list: "flex w-full max-w-md min-w-0 flex-col rounded-density-surface edge bg-card",
      row: "w-full min-w-0 gap-1 border-b px-4 py-3 last:border-b-0",
      label: "flex w-full min-w-0 justify-between gap-4",
      title: "min-w-0 wrap-break-word",
    },
  },
  { twMerge: false },
);
