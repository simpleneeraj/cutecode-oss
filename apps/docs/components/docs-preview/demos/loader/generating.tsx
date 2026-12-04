import { Loader, LoaderFigure, LoaderVariant } from "@cutecode/ui/components/loader";

export function LoaderGenerating() {
  return (
    <div className="flex w-full max-w-64 min-w-0 flex-col gap-3">
      <div className="flex items-center gap-3 text-density-footnote text-muted-foreground" role="status">
        <LoaderFigure variant={LoaderVariant.Aurora} />
        Writing your summary…
      </div>
      <Loader label="Rendering preview…" variant={LoaderVariant.GradientSweep} />
    </div>
  );
}
