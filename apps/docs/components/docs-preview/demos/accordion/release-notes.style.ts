import { tv } from "tailwind-variants";

export const accordionReleaseNotesStyles = tv(
  {
    slots: {
      section: "flex w-full max-w-md min-w-0 flex-col gap-2",
      header: "flex min-w-0 items-center justify-between gap-3",
      heading: "truncate text-density-headline font-semibold text-foreground",
      title: "flex min-w-0 flex-wrap items-center gap-2",
      date: "text-density-footnote font-normal text-muted-foreground",
      changes: "flex flex-col gap-1.5 ps-4 list-disc",
    },
  },
  { twMerge: false },
);
