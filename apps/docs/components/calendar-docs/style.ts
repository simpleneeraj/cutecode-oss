import { tv } from "tailwind-variants";

export const calendarDocsStyles = tv(
  {
    slots: {
      root: "not-prose my-6 flex min-w-0 flex-col gap-3 text-foreground",
      header: "flex flex-wrap items-center gap-2",
      toolbar: "ms-auto flex min-w-0 max-w-full flex-wrap items-center justify-end gap-1",
      strip: "-my-1 flex min-w-0 shrink overflow-x-auto overflow-y-hidden py-1",
      variantStrip: "-my-1 order-last flex min-w-0 basis-full overflow-x-auto overflow-y-hidden py-1 md:order-first md:basis-auto",
      stage: "wallpaper relative flex h-demo min-w-0 flex-col overflow-clip rounded-surface squircle p-4 md:p-10",
      skeleton: "aspect-preview w-full rounded-field bg-muted/40",
      codeStack:
        "flex h-demo flex-col divide-y divide-border overflow-auto *:shrink-0 overscroll-contain rounded-surface squircle edge bg-card shadow-rest",
      dialogPopup: "row-span-3 row-start-1 h-full max-w-none",
      drawerPopup: "row-span-2 row-start-1 h-full",
      overlayPanel: "flex h-full min-h-0 flex-col",
      overlayStage: "flex min-h-0 min-w-0 flex-1 flex-col justify-center-safe",
    },
  },
  { twMerge: false },
);

export const deviceStyles = tv(
  {
    slots: {
      shell: "flex min-h-0 w-full min-w-0 flex-1 flex-col",
      fit: "flex min-h-0 w-full min-w-0 flex-1 flex-col items-center justify-center",
      phone: "device-rim relative shrink-0 rounded-device p-0.5 shadow-raised",
      phoneBezel: "rounded-device bg-island p-2",
      phoneScreen: "relative flex aspect-phone w-phone flex-col overflow-hidden rounded-screen bg-background text-foreground",
      island: "pointer-events-none absolute top-3 left-1/2 h-9 w-31 -translate-x-1/2 rounded-full bg-island",
      tablet: "device-rim relative shrink-0 rounded-tablet p-0.5 shadow-raised",
      tabletBezel: "relative rounded-tablet bg-island p-3",
      camera: "absolute top-0.75 left-1/2 size-1.5 -translate-x-1/2 rounded-full bg-island-ink/20",
      tabletScreen: "relative flex aspect-tablet w-tablet flex-col overflow-hidden rounded-tablet-screen bg-background text-foreground",
      viewport: "stage-viewport flex min-h-0 flex-1 flex-col overflow-y-auto overscroll-contain px-3 pb-6",
      glare: "device-glare pointer-events-none absolute inset-0",
      status: "flex items-center gap-1.5",
      signal: "flex items-end gap-px",
      battery: "flex h-2.5 w-5 items-center rounded-sm border border-foreground/60 p-px",
      batteryLevel: "h-full w-3/4 rounded-xs bg-foreground",
    },
  },
  { twMerge: false },
);

export const fitStyles = tv(
  {
    base: "flex flex-col",
    variants: {
      device: {
        phone: "device-zoom w-fit items-center",
        tablet: "device-zoom w-fit items-center",
        desktop: "max-h-(--fit-height) w-full min-w-0 items-stretch overflow-y-auto overscroll-contain",
      },
    },
  },
  { twMerge: false },
);

export const statusBarStyles = tv(
  {
    base: "pointer-events-none relative flex shrink-0 items-center justify-between font-semibold tabular-nums",
    variants: {
      device: {
        phone: "h-14 px-8 text-footnote",
        tablet: "h-7 px-5 text-caption1",
      },
    },
  },
  { twMerge: false },
);

export const homeBarStyles = tv(
  {
    base: "pointer-events-none absolute bottom-2 left-1/2 -translate-x-1/2 rounded-full bg-foreground/80",
    variants: {
      device: {
        phone: "h-1.5 w-34",
        tablet: "h-1 w-1/4",
      },
    },
  },
  { twMerge: false },
);

export const sideButtonStyles = tv(
  {
    base: "device-button absolute",
    variants: {
      position: {
        mute: "top-1/6 -left-1 h-8 w-1 rounded-l-sm",
        volumeUp: "top-1/4 -left-1 h-14 w-1 rounded-l-sm",
        volumeDown: "top-1/3 -left-1 mt-2 h-14 w-1 rounded-l-sm",
        power: "top-1/4 -right-1 h-20 w-1 rounded-r-sm",
        topPower: "-top-1 right-16 h-1 w-12 rounded-t-sm",
        sideVolumeUp: "top-12 -right-1 h-12 w-1 rounded-r-sm",
        sideVolumeDown: "top-26 -right-1 h-12 w-1 rounded-r-sm",
      },
    },
  },
  { twMerge: false },
);

export const signalBarStyles = tv(
  {
    base: "w-0.5 rounded-full bg-foreground",
    variants: {
      level: {
        low: "h-1",
        medium: "h-1.5",
        high: "h-2",
        full: "h-2.5",
      },
    },
  },
  { twMerge: false },
);
