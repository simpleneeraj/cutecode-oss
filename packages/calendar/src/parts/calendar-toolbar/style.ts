import { tv } from "tailwind-variants/lite";

export const calendarToolbarStyles = tv(
  {
    slots: {
      root: "flex min-h-11 shrink-0 flex-wrap items-center gap-x-3 gap-y-2.5 in-data-phone-overview:sticky in-data-phone-overview:top-0 in-data-phone-overview:z-40 in-data-phone-overview:bg-background in-data-phone-overview:pt-safe-compact in-data-phone-overview:pb-2",
      heading: "me-auto flex min-w-0 items-baseline gap-2",
      title: "truncate font-heading font-semibold text-title3 tracking-tight",
      subtitle: "truncate text-muted-foreground text-subheadline tabular-nums @max-md:hidden",
      stepper: "flex items-center gap-1",
      arrow: "rtl:-scale-x-100",
      fullLabel: "@max-xl:hidden",
      icon: "size-4.5 @xl:hidden",
    },
  },
  { twMerge: false },
);
