import { tv } from "tailwind-variants";

export const alertDialogDeleteProjectStyles = tv(
  {
    slots: {
      root: "flex w-full max-w-md min-w-0 flex-col gap-4 rounded-density-surface edge bg-card p-4 shadow-rest sm:flex-row sm:items-center",
      details: "flex min-w-0 flex-1 flex-col gap-1",
      title: "font-medium",
      description: "text-density-footnote text-muted-foreground",
      form: "contents",
      panel: "flex flex-col px-6 pb-6",
      field: "w-full",
      name: "font-mono break-all",
    },
  },
  { twMerge: false },
);
