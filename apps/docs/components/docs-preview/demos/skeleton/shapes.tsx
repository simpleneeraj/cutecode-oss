import { Skeleton } from "@cutecode/ui/components/skeleton";
import { Fragment } from "react";

export function SkeletonShapes() {
  return (
    <Fragment>
      <Skeleton style={{ borderRadius: "50%", height: 40, width: 40 }} />
      <Skeleton style={{ height: 12, width: 160 }} />
      <Skeleton style={{ height: 96, width: 160 }} />
    </Fragment>
  );
}
