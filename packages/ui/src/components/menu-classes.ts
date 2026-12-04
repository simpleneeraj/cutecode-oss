export const menuClassNames = {
  positioner: "z-50",
  popup:
    "relative flex origin-(--transform-origin) overflow-hidden transition-popup outline-none not-[class*='w-']:min-w-48 data-ending-style:scale-98 data-ending-style:opacity-0 data-starting-style:scale-98 data-starting-style:opacity-0 motion-reduce:transition-none",
  viewport: "max-h-(--available-height) w-full overflow-y-auto p-1",
  item: "flex min-h-row cursor-default items-center gap-2 rounded-item px-row-inset py-1 text-density-body text-foreground outline-none select-none data-disabled:pointer-events-none data-disabled:opacity-64 data-highlighted:bg-foreground/7 data-inset:ps-8 data-[variant=destructive]:text-destructive-foreground data-[variant=destructive]:data-highlighted:bg-destructive-soft [&>svg]:pointer-events-none [&>svg]:-mx-0.5 [&>svg]:shrink-0 [&>svg:not([class*='opacity-'])]:opacity-80 [&>svg:not([class*='size-'])]:size-4.5 sm:[&>svg:not([class*='size-'])]:size-4",
  choiceItem:
    "relative flex min-h-row cursor-default items-center gap-2 rounded-item py-1 text-density-body text-foreground outline-none in-data-[side=none]:min-w-anchor-inset data-disabled:pointer-events-none data-disabled:opacity-64 data-highlighted:bg-foreground/7 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4.5 sm:[&_svg:not([class*='size-'])]:size-4",
  checkItem: "ps-7 pe-4",
  switchItem: "justify-between gap-4 ps-row-inset pe-1.5",
  indicator: "absolute start-row-inset text-foreground",
  groupLabel:
    "px-row-inset py-1.5 text-density-footnote font-medium text-muted-foreground data-inset:ps-9 sm:data-inset:ps-8",
  separator: "mx-row-inset my-1 h-px bg-border",
  shortcut: "ms-auto font-sans text-density-footnote font-medium tracking-widest text-muted-foreground",
  subTrigger:
    "flex min-h-row cursor-default items-center gap-2 rounded-item px-row-inset py-1 text-density-body text-foreground outline-none data-disabled:pointer-events-none data-disabled:opacity-64 data-highlighted:bg-foreground/7 data-inset:ps-8 data-popup-open:bg-foreground/7 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4.5 sm:[&_svg:not([class*='size-'])]:size-4 [&>svg:not(:last-child)]:-mx-0.5",
  subTriggerArrow: "ms-auto -me-0.5 text-muted-foreground",
  switchTrack:
    "inline-flex h-4.5 w-7.5 shrink-0 items-center rounded-full bg-muted p-px transition-colors duration-color ease-out data-checked:bg-brand motion-reduce:transition-none sm:h-3.5 sm:w-5.5",
  switchThumb:
    "pointer-events-none block size-4 origin-left rounded-full bg-on-fill shadow-thumb transition-transform duration-snappy ease-snappy in-[[data-slot$=checkbox-item]:active:not([data-disabled])]:scale-x-110 in-[[data-slot$=checkbox-item][data-checked]]:origin-right in-[[data-slot$=checkbox-item][data-checked]]:translate-x-3 rtl:origin-right rtl:in-[[data-slot$=checkbox-item][data-checked]]:origin-left rtl:in-[[data-slot$=checkbox-item][data-checked]]:-translate-x-3 motion-reduce:transition-none sm:size-3 sm:in-[[data-slot$=checkbox-item][data-checked]]:translate-x-2 sm:rtl:in-[[data-slot$=checkbox-item][data-checked]]:-translate-x-2",
};
