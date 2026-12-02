import { tv } from "tailwind-variants";

export const weatherStyles = tv({
  slots: {
    unitToggle: "min-w-11",
    badge:
      "inline-flex shrink-0 items-center gap-0.5 text-caption1 tabular-nums opacity-80",
    badgeIcon: "size-3.5",
    panel: "flex flex-col gap-2 rounded-density-surface glass p-3 shadow-glass",
    panelTitle: "text-footnote font-semibold text-muted-foreground",
    list: "grid grid-cols-7 gap-1",
    row: "flex min-w-0 flex-col items-center gap-1 py-1 text-center",
    rowIcon: "size-5 shrink-0 text-muted-foreground",
    rowDay: "w-full truncate text-caption1 text-muted-foreground",
    rowTemps: "flex gap-1 text-caption1 text-muted-foreground tabular-nums",
    rowHigh: "font-semibold text-foreground",
    note: "py-2 text-footnote text-muted-foreground",
    view: "grid grid-cols-1 gap-px bg-border sm:grid-cols-7",
    day: "flex min-h-28 flex-col gap-2 bg-card p-3",
    dayName: "text-footnote font-semibold",
    dayIcon: "size-7 text-muted-foreground",
    dayTemps: "text-title3 tabular-nums",
    dayMeta: "text-caption1 text-muted-foreground",
  },
});
