import { tv } from "tailwind-variants";

export const previewPageStyles = tv(
  {
    slots: {
      page: "flex h-dvh w-full min-w-0 flex-col justify-center-safe overflow-y-auto bg-background p-4 text-foreground md:p-8",
    },
  },
  { twMerge: false },
);
