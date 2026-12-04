import { tv } from "tailwind-variants";

export const cardNotificationsStyles = tv(
  {
    slots: {
      card: "w-full max-w-md min-w-0",
      list: "flex flex-col gap-5",
      row: "w-full flex-row items-center justify-between gap-4",
      text: "flex min-w-0 flex-col gap-1",
    },
  },
  { twMerge: false },
);
