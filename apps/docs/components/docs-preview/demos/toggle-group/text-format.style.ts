import { tv } from "tailwind-variants";

export const toggleGroupTextFormatStyles = tv(
  {
    slots: {
      card: "w-full max-w-sm min-w-0",
      panel: "flex min-w-0 flex-col gap-4",
      toolbar: "flex flex-wrap items-center gap-2",
      note: "min-w-0 text-density-body text-foreground",
    },
    variants: {
      bold: { true: { note: "font-semibold" } },
      italic: { true: { note: "italic" } },
      underline: { true: { note: "underline" } },
      align: {
        start: { note: "text-start" },
        center: { note: "text-center" },
        end: { note: "text-end" },
      },
    },
  },
  { twMerge: false },
);
