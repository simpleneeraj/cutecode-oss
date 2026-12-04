import { tv } from "tailwind-variants";

export const windowTerminalStyles = tv(
  {
    slots: {
      frame: "flex w-full max-w-md min-w-0",
      log: "flex min-w-0 flex-col gap-1.5 font-mono text-density-footnote",
      line: "min-w-0 wrap-break-word text-muted-foreground",
      command: "min-w-0 wrap-break-word text-foreground",
      done: "flex min-w-0 items-start gap-2 wrap-break-word text-foreground",
      icon: "size-4 shrink-0",
    },
  },
  { twMerge: false },
);
