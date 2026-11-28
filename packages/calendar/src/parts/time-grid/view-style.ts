import { tv } from "tailwind-variants/lite";

export const timeGridViewStyles = tv(
  {
    slots: {
      root: "@container flex min-h-0 min-w-0 flex-col gap-3.5",
      surface: "glass flex min-h-0 min-w-0 flex-col overflow-clip rounded-density-overlay shadow-glass",
      empty:
        "glass pointer-events-none sticky bottom-4 z-20 mx-auto -mt-12 mb-4 w-fit rounded-control px-3.5 py-1.5 text-center text-footnote text-muted-foreground shadow-glass",
    },
  },
  { twMerge: false },
);

export const timeGridExampleStyles = tv({ base: "flex min-h-0 min-w-0 flex-col" }, { twMerge: false });
