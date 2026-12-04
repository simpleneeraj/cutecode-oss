import { Loader, LoaderVariant } from "@cutecode/ui/components/loader";

export function LoaderUpload() {
  return (
    <div className="flex w-full max-w-64 min-w-0 flex-col gap-2 rounded-density-surface edge bg-card p-4">
      <div className="flex min-w-0 items-center justify-between gap-3 text-density-footnote">
        <span className="min-w-0 truncate font-medium">launch-video-final-cut.mp4</span>
        <span className="shrink-0 text-muted-foreground">Uploading…</span>
      </div>
      <Loader label="Uploading launch-video-final-cut.mp4…" variant={LoaderVariant.Sweep} />
    </div>
  );
}
