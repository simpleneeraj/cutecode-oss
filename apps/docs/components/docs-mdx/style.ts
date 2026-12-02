import { tv } from "tailwind-variants";

export const headingStyles = tv(
  {
    slots: {
      root: "group/heading flex flex-row items-center gap-1.5",
      heading: "scroll-m-28",
      anchor:
        "not-prose press relative hit-area inline-flex size-7 shrink-0 items-center justify-center rounded-control text-muted-foreground opacity-0 transition-opacity duration-fade hover:bg-muted hover:text-foreground focus-visible:opacity-100 group-hover/heading:opacity-100 pointer-coarse:opacity-100",
      icon: "size-4",
      status: "sr-only",
    },
  },
  { twMerge: false },
);

export const codeBlockStyles = tv(
  {
    slots: {
      cornerActions: "absolute end-3 top-3 z-2 rounded-control bg-card",
      iconCopy:
        "press relative hit-area inline-flex size-7 items-center justify-center rounded-control text-muted-foreground hover:bg-muted hover:text-foreground",
      icon: "size-4 shrink-0 text-muted-foreground",
      status: "sr-only",
    },
  },
  { twMerge: false },
);
