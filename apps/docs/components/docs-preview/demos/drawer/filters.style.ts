import { tv } from "tailwind-variants";

export const drawerFiltersStyles = tv(
  {
    slots: {
      body: "flex flex-col gap-6",
      strip: "-mx-1 flex min-w-0 overflow-x-auto px-1 pb-1",
      priceValue: "mb-3",
    },
  },
  { twMerge: false },
);
