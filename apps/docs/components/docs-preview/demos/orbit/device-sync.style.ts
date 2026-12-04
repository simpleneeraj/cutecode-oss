import { tv } from "tailwind-variants";

export const orbitDeviceSyncStyles = tv(
  {
    slots: {
      card: "flex w-full max-w-sm min-w-0 flex-col rounded-density-surface edge bg-card",
      header: "flex min-w-0 flex-col items-center gap-2 border-b px-4 pt-4 pb-5 text-center",
      orbit: "w-full max-w-60",
      title: "font-semibold wrap-break-word",
      status: "text-sm text-muted-foreground",
      row: "w-full min-w-0 flex-row items-center gap-3 border-b px-4 py-3 last:border-b-0",
      icon: "size-5 shrink-0 text-muted-foreground",
      label: "min-w-0 flex-1 truncate",
    },
  },
  { twMerge: false },
);
