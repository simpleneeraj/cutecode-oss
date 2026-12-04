import { tv } from "tailwind-variants";

export const checkboxTermsStyles = tv(
  {
    slots: {
      root: "flex w-full max-w-sm min-w-0 flex-col gap-4",
      agreement: "flex flex-col gap-2",
      label: "items-start",
      message: "min-h-4.5 ps-6.5 text-density-footnote sm:min-h-4 sm:ps-6",
    },
    variants: {
      status: {
        idle: { message: "text-muted-foreground" },
        missing: { message: "text-destructive-foreground" },
        created: { message: "text-success-foreground" },
      },
    },
  },
  { twMerge: false },
);
