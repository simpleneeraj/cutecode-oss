import { Skeleton } from "@cutecode/ui/components/skeleton";
import { Fragment } from "react";

export function SkeletonThumbnail() {
  return (
    <Fragment>
      <Skeleton style={{ borderRadius: "50%", height: 48, width: 48 }} />
      <Skeleton style={{ height: 16, width: 160 }} />
    </Fragment>
  );
}
