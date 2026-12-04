import { tv } from "tailwind-variants";

export const pageControlWeatherStyles = tv(
  {
    slots: {
      root: "flex w-full max-w-xs min-w-0 cursor-grab touch-pan-y flex-col items-center gap-4 rounded-density-surface p-5 wallpaper outline-none select-none focus-visible:shadow-focus active:cursor-grabbing",
      city: "flex w-full min-w-0 flex-col items-center gap-1 text-center",
      name: "w-full truncate text-density-body font-semibold text-foreground",
      icon: "size-12 text-foreground",
      temperature: "text-title3 font-semibold text-foreground tabular-nums",
      summary: "w-full truncate text-density-subheadline text-muted-foreground",
    },
  },
  { twMerge: false },
);
