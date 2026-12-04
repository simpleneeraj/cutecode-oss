import { tv } from "tailwind-variants";

export const skeletonSettingsStyles = tv(
  {
    slots: {
      form: "flex w-full max-w-sm min-w-0 flex-col gap-4",
      title: "text-density-body font-semibold text-foreground",
      field: "flex min-w-0 flex-col gap-2",
      label: "text-density-subheadline font-medium text-foreground",
      input: "h-control-medium w-full rounded-density-field",
      action: "self-end",
    },
  },
  { twMerge: false },
);
