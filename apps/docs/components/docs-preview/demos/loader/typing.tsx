import { LoaderFigure, LoaderVariant } from "@cutecode/ui/components/loader";

export function LoaderTyping() {
  return (
    <div className="flex items-center gap-2.5" role="status">
      <span className="flex rounded-density-surface bg-secondary px-3 py-3">
        <LoaderFigure variant={LoaderVariant.Typing} />
      </span>
      <span className="text-density-caption text-muted-foreground">Maya is typing…</span>
    </div>
  );
}
