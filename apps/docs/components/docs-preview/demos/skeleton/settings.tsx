import { Button } from "@cutecode/ui/components/button";
import { Skeleton } from "@cutecode/ui/components/skeleton";

import { skeletonSettingsStyles } from "./settings.style";

const fields = ["Display name", "Email", "Time zone"];
const styles = skeletonSettingsStyles();

export function SkeletonSettings() {
  return (
    <section aria-busy="true" aria-label="Account settings" className={styles.form()}>
      <h3 className={styles.title()}>Account settings</h3>
      {fields.map((field) => (
        <div className={styles.field()} key={field}>
          <span className={styles.label()}>{field}</span>
          <Skeleton className={styles.input()} />
        </div>
      ))}
      <Button className={styles.action()} disabled>
        Save changes
      </Button>
    </section>
  );
}
