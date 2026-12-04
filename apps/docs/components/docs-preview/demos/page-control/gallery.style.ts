import { tv } from "tailwind-variants";

export const pageControlGalleryStyles = tv(
  {
    slots: {
      root: "flex w-full max-w-sm min-w-0 flex-col gap-3",
      frame: "relative min-w-0 overflow-hidden rounded-density-surface edge has-focus-visible:shadow-focus",
      strip: "flex snap-x snap-mandatory overflow-x-auto outline-none",
      photo: "flex aspect-video w-full shrink-0 snap-center flex-col items-center justify-center gap-2 wallpaper",
      photoIcon: "size-10 text-muted-foreground",
      photoName: "text-density-footnote text-muted-foreground",
      dots: "pointer-events-none absolute inset-x-0 bottom-3 flex justify-center",
      details: "flex min-w-0 items-start justify-between gap-3",
      text: "flex min-w-0 flex-col gap-0.5",
      name: "truncate text-density-body font-semibold text-foreground",
      place: "truncate text-density-subheadline text-muted-foreground",
      price: "shrink-0 text-density-subheadline text-foreground",
    },
  },
  { twMerge: false },
);
