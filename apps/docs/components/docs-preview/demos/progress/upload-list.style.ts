import { tv } from "tailwind-variants";

export enum UploadStatus {
  Waiting = "waiting",
  Uploading = "uploading",
  Done = "done",
  Failed = "failed",
}

export const progressUploadListStyles = tv(
  {
    slots: {
      root: "flex w-full max-w-sm min-w-0 flex-col gap-4",
      header: "flex min-w-0 items-center justify-between gap-3",
      title: "min-w-0 truncate text-density-body font-semibold text-foreground",
      list: "flex min-w-0 flex-col gap-4",
      row: "flex min-w-0 items-center gap-3",
      tile: "flex size-10 shrink-0 items-center justify-center rounded-control bg-muted text-muted-foreground",
      progress: "min-w-0 flex-1",
      top: "flex min-w-0 items-baseline justify-between gap-3",
      label: "min-w-0 truncate",
      status: "shrink-0 text-density-footnote text-muted-foreground tabular-nums",
      value: "text-density-footnote text-muted-foreground",
      indicator: "",
      icon: "size-5",
      doneIcon: "size-5 shrink-0 text-success-foreground",
      action: "shrink-0",
    },
    variants: {
      status: {
        [UploadStatus.Waiting]: {},
        [UploadStatus.Uploading]: {},
        [UploadStatus.Done]: { indicator: "bg-success", status: "text-success-foreground" },
        [UploadStatus.Failed]: { indicator: "bg-destructive", status: "text-destructive-foreground" },
      },
    },
  },
  { twMerge: false },
);
