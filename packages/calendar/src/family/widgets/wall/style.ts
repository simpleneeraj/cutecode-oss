import { tv } from "tailwind-variants/lite";

export const widgetWallStyles = tv(
  {
    slots: {
      grid: "grid w-full grid-flow-dense grid-cols-2 gap-3 md:mx-auto md:w-fit md:grid-cols-4 md:gap-6 xl:grid-cols-6",
      tile: "flex min-w-0",
      wide: "col-span-2 flex min-w-0 md:col-span-4 md:row-span-2",
      pair: "col-span-2 flex min-w-0",
    },
  },
  { twMerge: false },
);
