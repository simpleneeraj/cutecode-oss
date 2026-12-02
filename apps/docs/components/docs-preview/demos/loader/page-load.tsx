import { LoaderFigure, LoaderSize, LoaderVariant } from "@cutecode/ui/components/loader";

export function LoaderPageLoad() {
  return (
    <div className="flex w-40 flex-col items-center gap-3 text-density-footnote text-muted-foreground" role="status">
      <LoaderFigure size={LoaderSize.Large} variant={LoaderVariant.FloatingMark} />
      Opening your workspace…
    </div>
  );
}
