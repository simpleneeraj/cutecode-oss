import { tv } from "tailwind-variants";

export const installCommandSetupStepsStyles = tv(
  {
    slots: {
      card: "w-full max-w-md min-w-0",
      list: "flex flex-col gap-5",
      step: "flex min-w-0 flex-col gap-2.5",
      heading: "flex min-w-0 items-center gap-2",
      title: "min-w-0 truncate font-medium text-density-subheadline",
    },
  },
  { twMerge: false },
);
