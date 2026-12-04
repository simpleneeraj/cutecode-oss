import { tv } from "tailwind-variants";

export const otpFieldEmailVerificationStyles = tv(
  {
    slots: {
      form: "flex w-full max-w-sm min-w-0 flex-col items-center gap-6 text-center",
      badge: "flex size-12 items-center justify-center rounded-full bg-muted text-foreground",
      icon: "size-6",
      heading: "flex min-w-0 flex-col gap-1",
      title: "font-heading text-lg font-semibold text-foreground",
      body: "text-density-subheadline break-words text-muted-foreground",
      field: "items-center",
      actions: "flex w-full flex-col gap-2",
      submit: "w-full",
    },
  },
  { twMerge: false },
);
