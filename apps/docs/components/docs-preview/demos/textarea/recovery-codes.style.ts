import { tv } from "tailwind-variants";

export const textareaRecoveryCodesStyles = tv(
  {
    slots: {
      field: "w-full max-w-sm min-w-0",
      codes: "font-mono tabular-nums",
      footer: "flex w-full min-w-0 flex-wrap items-center justify-between gap-3",
    },
  },
  { twMerge: false },
);
