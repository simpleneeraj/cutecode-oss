import { Loader, LoaderVariant } from "@cutecode/ui/components/loader";
import { Skeleton } from "@cutecode/ui/components/skeleton";

export function LoaderRows() {
  return (
    <div className="flex w-full max-w-72 min-w-0 flex-col gap-4">
      <Loader label="Loading people…" variant={LoaderVariant.Shimmer} />
      <div aria-hidden="true" className="flex items-center gap-3">
        <Skeleton className="size-12 rounded-full" />
        <div className="flex flex-1 flex-col gap-2">
          <Skeleton className="h-2.5 w-3/4" />
          <Skeleton className="h-2.5 w-1/2" />
        </div>
      </div>
    </div>
  );
}
