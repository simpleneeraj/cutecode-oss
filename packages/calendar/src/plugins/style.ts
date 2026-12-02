import { tv } from "tailwind-variants/lite";

export const pluginStyles = tv(
  {
    slots: {
      host: "@container flex min-h-0 min-w-0 flex-col",
      layout: "flex min-h-0 min-w-0 flex-col gap-3.5 @4xl:flex-row",
      main: "flex min-h-0 min-w-0 flex-1 flex-col",
      panel: "flex min-w-0 flex-col gap-3 @4xl:sticky @4xl:top-0 @4xl:w-72 @4xl:shrink-0 @4xl:self-start",
      toolbar: "flex flex-wrap items-center gap-1",
      below: "flex min-w-0 flex-col gap-2",
      decorations: "flex shrink-0 items-center gap-0.5",
      actions: "flex flex-wrap gap-1.5",
      toolbarFallback: "h-8 w-16 rounded-density-control",
      panelFallback: "h-28 w-full rounded-density-surface",
      failed: "inline-flex h-6 items-center rounded-chip bg-destructive-soft px-2 text-caption1 text-destructive-foreground",
    },
  },
  { twMerge: false },
);

export const pluginViewStyles = tv(
  {
    slots: {
      root: "@container flex min-h-0 min-w-0 flex-col gap-3.5",
      surface: "glass-clip flex min-h-0 min-w-0 flex-col overflow-clip rounded-density-overlay shadow-glass",
      fallback: "h-96 w-full rounded-density-overlay",
    },
  },
  { twMerge: false },
);
