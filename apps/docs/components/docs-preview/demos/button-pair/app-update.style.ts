import { tv } from "tailwind-variants";

export const buttonPairAppUpdateStyles = tv(
  {
    slots: {
      card: "w-full max-w-sm min-w-0",
      header: "flex flex-row items-start gap-3",
      icon: "size-6 shrink-0 text-primary",
      text: "flex min-w-0 flex-col gap-1",
      panel: "flex flex-col items-start gap-3",
      status: "text-sm text-muted-foreground",
    },
  },
  { twMerge: false },
);
