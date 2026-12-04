import { tv } from "tailwind-variants";

export const tabsInstallCommandStyles = tv(
  {
    slots: {
      root: "w-full max-w-md min-w-0 gap-0 overflow-hidden rounded-density-surface edge bg-card",
      list: "w-full border-b px-2",
      panel: "min-w-0 overflow-x-auto p-4",
      code: "font-mono text-density-footnote whitespace-pre",
    },
  },
  { twMerge: false },
);
