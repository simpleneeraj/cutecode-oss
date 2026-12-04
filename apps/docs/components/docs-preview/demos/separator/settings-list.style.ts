import { tv } from "tailwind-variants";

export const separatorSettingsListStyles = tv(
  {
    slots: {
      card: "w-full max-w-sm min-w-0",
      list: "flex flex-col gap-3",
      row: "flex min-w-0 items-center justify-between gap-4",
      label: "shrink-0 text-density-subheadline font-medium",
      value: "min-w-0 truncate text-density-subheadline text-muted-foreground",
    },
  },
  { twMerge: false },
);
