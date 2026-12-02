import { Loader, LoaderVariant } from "@cutecode/ui/components/loader";

export function LoaderUpload() {
  return (
    <div className="flex w-64 flex-col gap-2 rounded-density-surface edge bg-card p-4">
      <div className="flex items-center justify-between text-density-footnote">
        <span className="font-medium">launch-video.mp4</span>
        <span className="text-muted-foreground">Uploading…</span>
      </div>
      <Loader label="Uploading launch-video.mp4" variant={LoaderVariant.Sweep} />
    </div>
  );
}
