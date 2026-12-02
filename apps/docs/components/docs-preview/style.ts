import { tv } from "tailwind-variants";

export enum ThumbnailScale {
  Component = "component",
  Calendar = "calendar",
}

export const previewStyles = tv(
  {
    slots: {
      tray: "not-prose relative my-6 flex min-w-0 flex-col gap-1.5 rounded-density-overlay squircle bg-muted/72 p-1.5 text-foreground",
      header: "flex flex-wrap items-center gap-2",
      panel:
        "relative flex h-100 max-h-demo min-w-0 flex-col overflow-clip rounded-density-overlay-inner squircle bg-card inset-ring inset-ring-border shadow-rest p-6 md:p-10",
      codePanel:
        "flex h-100 max-h-demo min-w-0 flex-col overflow-auto overscroll-contain rounded-density-overlay-inner squircle bg-card inset-ring inset-ring-border shadow-rest",
    },
  },
  { twMerge: false },
);

export const stageFitStyles = tv(
  {
    slots: {
      box: "flex min-h-0 w-full min-w-0 flex-1 items-center justify-center",
      content:
        "fit-scale field-width-cap flex w-full flex-wrap items-center justify-center gap-3 *:data-[slot=card]:w-full *:data-[slot=card]:max-w-sm *:data-[slot=card-frame]:w-full *:data-[slot=card-frame]:max-w-sm",
    },
  },
  { twMerge: false },
);

export const galleryStyles = tv(
  {
    slots: {
      root: "not-prose my-6 flex min-w-0 flex-col gap-8 text-foreground",
      controls: "flex flex-col gap-2",
      searchRow: "flex min-w-0 gap-2",
      search: "relative flex min-w-0 flex-1 items-center",
      searchIcon: "pointer-events-none absolute start-3 z-10 size-4.5 text-muted-foreground",
      searchInput: "w-full **:data-[slot=input]:ps-9 **:data-[slot=input]:pe-10",
      clear: "absolute end-1",
      groupSelect: "w-36 shrink-0 rounded-control bg-muted inset-ring-0 not-disabled:inset-shadow-none sm:w-44",
      status: "text-footnote text-muted-foreground tabular-nums",
      grid: "grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3",
      card: "group/card relative flex flex-col overflow-clip rounded-surface squircle edge bg-card shadow-rest transition-shadow duration-fade has-focus-visible:shadow-focus hover:shadow-raised",
      stage: "flex aspect-4/3 min-h-0 flex-col items-center justify-center overflow-clip bg-muted/72 p-5",
      body: "flex flex-col gap-1 p-4",
      name: "font-semibold text-body outline-none after:absolute after:inset-0",
      description: "line-clamp-1 text-footnote text-muted-foreground",
      placeholder: "size-10 text-muted-foreground/40",
      skeleton: "h-16 w-32 rounded-field bg-muted/40",
      empty: "rounded-surface squircle edge bg-card",
    },
  },
  { twMerge: false },
);

export const thumbnailStyles = tv(
  {
    base: "pointer-events-none flex flex-wrap items-center justify-center gap-3",
    variants: {
      scale: {
        [ThumbnailScale.Component]: "thumbnail-zoom-75",
        [ThumbnailScale.Calendar]: "thumbnail-zoom-45 w-phone",
      },
    },
  },
  { twMerge: false },
);
