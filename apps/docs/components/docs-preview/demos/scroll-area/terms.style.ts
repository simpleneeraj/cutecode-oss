import { tv } from "tailwind-variants";

export const scrollAreaTermsStyles = tv(
  {
    slots: {
      card: "w-full max-w-sm min-w-0",
      body: "h-56 rounded-control inset-ring inset-ring-input",
      sections: "flex flex-col gap-4 p-4",
      section: "flex flex-col gap-1",
      heading: "font-medium text-foreground",
      text: "text-density-subheadline text-muted-foreground",
      panel: "flex flex-col gap-4",
      footer: "flex flex-col items-stretch gap-3",
      status: "text-density-subheadline text-success-foreground",
    },
  },
  { twMerge: false },
);
