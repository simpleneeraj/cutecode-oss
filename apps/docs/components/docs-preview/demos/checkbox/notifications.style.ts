import { tv } from "tailwind-variants";

export const checkboxNotificationsStyles = tv(
  {
    slots: {
      root: "flex w-full max-w-sm min-w-0 flex-col gap-5",
      field: "gap-1",
      description: "ps-6.5 sm:ps-6",
    },
  },
  { twMerge: false },
);
