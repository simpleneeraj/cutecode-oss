import { LoaderFigure, LoaderSize, LoaderVariant } from "@cutecode/ui/components/loader";
import { Widget5Icon } from "@solar-icons/react/bold/widget-5";

export function LoaderPageLoad() {
  return (
    <div className="flex w-40 flex-col items-center gap-3 text-density-footnote text-muted-foreground" role="status">
      <LoaderFigure size={LoaderSize.Large} variant={LoaderVariant.FloatingMark}>
        <Widget5Icon aria-hidden="true" />
      </LoaderFigure>
      Opening your workspace…
    </div>
  );
}
