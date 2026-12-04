export const comboboxClassNames = {
  chipsInput:
    "min-w-12 flex-1 bg-transparent text-density-body outline-none placeholder:text-muted-foreground [[data-slot=combobox-chip]+&]:ps-0.5",
  chipsInputSmall: "ps-1.5",
  chipsInputDefault: "ps-2",
  trigger: "has-[+[data-slot=combobox-clear]]:hidden",
  positioner: "z-50 select-none",
  popup: "flex max-h-popup flex-1 flex-col text-foreground",
  item: "grid min-h-row grid-cols-[1rem_minmax(0,1fr)] items-center gap-2 rounded-density-control py-1 ps-row-inset pe-4 text-density-body outline-none in-data-[side=none]:min-w-anchor-inset data-disabled:pointer-events-none data-disabled:opacity-64 data-highlighted:bg-foreground/7 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4.5 sm:[&_svg:not([class*='size-'])]:size-4",
  itemIndicator: "col-start-1 text-foreground",
  itemText: "col-start-2 min-w-0 wrap-anywhere",
  separator: "mx-row-inset my-1 h-px bg-border last:hidden",
  group: "[[role=group]+&]:mt-1.5",
  groupLabel: "px-row-inset py-1.5 text-density-footnote font-medium text-muted-foreground",
  empty: "text-center text-density-body text-muted-foreground not-empty:p-2",
  list: "not-empty:scroll-py-1 not-empty:p-1 in-data-has-overflow-y:pe-3",
  status: "px-3 py-2 text-density-footnote font-medium text-muted-foreground empty:m-0 empty:p-0",
  chips:
    "relative inline-flex min-h-control-medium w-full flex-wrap gap-1 rounded-density-field edge bg-card p-1 text-density-body text-foreground inset-ring inset-ring-input transition-shadow outline-none *:min-h-7 focus-within:shadow-focus has-autofill:bg-foreground/4 has-data-[size=lg]:min-h-control-large has-data-[size=lg]:*:min-h-8 has-data-[size=sm]:min-h-control-small has-data-[size=sm]:*:min-h-6 sm:*:min-h-6 sm:has-data-[size=lg]:*:min-h-7 sm:has-data-[size=sm]:*:min-h-5",
  chipsStartAddon:
    "flex shrink-0 items-center ps-2 text-muted-foreground has-[+[data-slot=combobox-chip]]:pe-2 has-[~[data-size=sm]]:ps-1.5 has-[~[data-size=sm]]:has-[+[data-slot=combobox-chip]]:pe-1.5 [&_svg]:pointer-events-none [&_svg]:-ms-0.5 [&_svg]:-me-1.5 [&_svg:not([class*='size-'])]:size-4.5 sm:[&_svg:not([class*='size-'])]:size-4",
  chip: "flex items-center rounded-density-control bg-secondary ps-2 text-density-footnote font-medium text-secondary-foreground outline-none [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 sm:[&_svg:not([class*='size-'])]:size-3.5",
  chipRemove:
    "hit-area relative h-full shrink-0 rounded-density-control px-1.5 text-muted-foreground hover:text-foreground [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 sm:[&_svg:not([class*='size-'])]:size-3.5",
};
