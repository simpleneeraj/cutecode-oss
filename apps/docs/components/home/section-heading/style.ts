import { tv } from "tailwind-variants";

export const sectionHeadingStyles = tv(
  {
    slots: {
      root: "flex max-w-170 flex-col gap-3",
      eyebrow: "flex text-footnote font-semibold text-brand-ink",
      title: "font-heading text-3xl/9 font-semibold tracking-tight text-balance text-foreground md:text-5xl/13",
      lead: "text-body/6 text-pretty text-muted-foreground md:text-lg/7",
      extra: "flex flex-col gap-5 pt-2",
    },
    variants: {
      isCentered: {
        true: { root: "items-center self-center text-center", extra: "items-center" },
        false: { root: "items-start", extra: "items-start" },
      },
    },
    defaultVariants: { isCentered: false },
  },
  { twMerge: false },
);
