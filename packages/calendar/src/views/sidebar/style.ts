import { tv } from "tailwind-variants/lite";

export const sidebarAreaStyles = tv(
  {
    slots: {
      shell: "@container flex min-h-0 min-w-0 flex-1 gap-5",
      pane: "sticky top-0 hidden w-63 shrink-0 flex-col self-start in-data-[measured=true]:flex @5xl:flex",
      placeholder: "h-80 w-full rounded-density-surface",
      trigger: "shrink-0 self-start",
      triggerPlaceholder: "size-control-medium shrink-0 rounded-control",
      sheet: "max-w-80",
      main: "flex min-h-0 min-w-0 flex-1 flex-col",
    },
    variants: {
      isPane: {
        true: { shell: "flex-row" },
        false: { shell: "flex-col" },
      },
    },
  },
  { twMerge: false },
);
