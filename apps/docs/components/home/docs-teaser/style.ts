import { tv } from "tailwind-variants";

export const docsTeaserStyles = tv(
  {
    slots: {
      preview: "flex w-full min-w-0 flex-col gap-3",
      previewTitle: "font-heading text-title3 font-semibold text-foreground",
      previewLead: "text-subheadline text-muted-foreground",
      stage: "flex min-h-60 items-center justify-center rounded-surface wallpaper p-6 squircle",
      stageContent: "flex w-full",
      code: "w-full font-mono text-caption1/5 wrap-anywhere whitespace-pre-wrap text-foreground",
      keyword: "text-brand-ink",
      type: "text-syntax-type",
      string: "text-syntax-string",
      links: "grid w-full gap-3 md:grid-cols-3 md:gap-4",
      link: "group flex min-h-18 press items-center gap-3 rounded-surface edge bg-card p-3 pr-4 text-card-foreground shadow-rest transition duration-snappy ease-snappy outline-none squircle hover:shadow-raised focus-visible:shadow-focus",
      linkText: "flex min-w-0 flex-1 flex-col",
      linkTitle: "text-body font-semibold text-foreground",
      linkLine: "truncate text-subheadline text-muted-foreground",
      linkIcon: "size-4.5 shrink-0 text-muted-foreground",
    },
    variants: {
      isPreview: {
        true: { stageContent: "w-44" },
      },
    },
  },
  { twMerge: false },
);
