import { tv } from "tailwind-variants";

export const weatherStyles = tv({
  slots: {
    unitToggle: "min-w-11",
    badge: "inline-flex shrink-0 items-center gap-0.5 text-caption1 tabular-nums opacity-80",
    badgeIcon: "size-3.5",
    panel: "glass flex flex-col gap-2 rounded-density-surface p-3 shadow-glass",
    panelTitle: "font-semibold text-footnote text-muted-foreground",
    list: "flex flex-col",
    row: "flex min-h-11 items-center gap-3 border-border border-b last:border-b-0",
    rowIcon: "size-5 shrink-0 text-muted-foreground",
    rowDay: "flex-1 truncate text-subheadline",
    rowTemps: "shrink-0 text-footnote text-muted-foreground tabular-nums",
    note: "py-2 text-footnote text-muted-foreground",
    view: "grid grid-cols-1 gap-px bg-border sm:grid-cols-7",
    day: "flex min-h-28 flex-col gap-2 bg-card p-3",
    dayName: "font-semibold text-footnote",
    dayIcon: "size-7 text-muted-foreground",
    dayTemps: "text-title3 tabular-nums",
    dayMeta: "text-caption1 text-muted-foreground",
  },
});
