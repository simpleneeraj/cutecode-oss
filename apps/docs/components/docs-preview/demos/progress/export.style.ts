import { tv } from "tailwind-variants";

export enum ExportStatus {
  Idle = "idle",
  Preparing = "preparing",
  Rendering = "rendering",
  Ready = "ready",
  Canceled = "canceled",
}

export const progressExportStyles = tv(
  {
    slots: {
      root: "flex w-full max-w-sm min-w-0 flex-col gap-4",
      file: "flex min-w-0 items-center gap-3",
      tile: "flex size-10 shrink-0 items-center justify-center rounded-control bg-muted text-muted-foreground",
      icon: "size-5",
      details: "flex min-w-0 flex-col",
      name: "truncate text-density-subheadline font-medium text-foreground",
      meta: "text-density-footnote text-muted-foreground",
      top: "flex min-w-0 items-baseline justify-between gap-3",
      value: "shrink-0 text-density-footnote text-muted-foreground",
      message: "text-density-footnote text-muted-foreground",
      indicator: "",
      actions: "flex flex-wrap items-center justify-end gap-2",
    },
    variants: {
      status: {
        [ExportStatus.Idle]: {},
        [ExportStatus.Preparing]: {},
        [ExportStatus.Rendering]: {},
        [ExportStatus.Ready]: { indicator: "bg-success" },
        [ExportStatus.Canceled]: {},
      },
    },
  },
  { twMerge: false },
);
