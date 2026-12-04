import { tv } from "tailwind-variants";

export const priceCardCurrentPlanStyles = tv(
  {
    slots: {
      plans: "grid w-full min-w-0 gap-4 md:grid-cols-2",
    },
  },
  { twMerge: false },
);
