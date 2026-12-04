import { tv } from "tailwind-variants";

export const accordionFaqStyles = tv(
  {
    slots: {
      section: "flex w-full max-w-md min-w-0 flex-col gap-2",
      heading: "text-density-headline font-semibold text-foreground",
    },
  },
  { twMerge: false },
);
