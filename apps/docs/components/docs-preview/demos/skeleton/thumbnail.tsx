import { Skeleton } from "@cutecode/ui/components/skeleton";

import { skeletonRowStyles } from "./row.style";

const styles = skeletonRowStyles();

export function SkeletonThumbnail() {
  return (
    <div aria-hidden="true" className={styles.row()}>
      <Skeleton className={styles.avatar()} />
      <div className={styles.lines()}>
        <Skeleton className={styles.lineLong()} />
        <Skeleton className={styles.lineShort()} />
      </div>
    </div>
  );
}
