import { Skeleton } from "@cutecode/ui/components/skeleton";
import { Fragment } from "react";

import { skeletonShapesStyles } from "./shapes.style";

const styles = skeletonShapesStyles();

export function SkeletonShapes() {
  return (
    <Fragment>
      <Skeleton className={styles.circle()} />
      <Skeleton className={styles.line()} />
      <Skeleton className={styles.block()} />
    </Fragment>
  );
}
