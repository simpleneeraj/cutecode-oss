import { tv } from "tailwind-variants";

export const priceCardPricingPageStyles = tv(
  {
    slots: {
      root: "flex w-full min-w-0 flex-col items-center gap-6",
      plans: "grid w-full min-w-0 gap-4 md:grid-cols-3",
    },
  },
  { twMerge: false },
);
