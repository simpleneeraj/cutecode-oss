import { tv } from "tailwind-variants";

export const orbitIntegrationsStyles = tv(
  {
    slots: {
      section: "flex w-full max-w-sm min-w-0 flex-col items-center gap-6 text-center",
      orbit: "w-full max-w-xs",
      text: "flex min-w-0 flex-col gap-2",
      title: "text-lg font-semibold text-balance wrap-break-word",
      description: "text-sm text-balance wrap-break-word text-muted-foreground",
    },
  },
  { twMerge: false },
);
