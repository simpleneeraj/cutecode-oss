import { Badge } from "@cutecode/ui/components/badge";

import { badgeHeadingLabelStyles } from "./heading-label.style";

export function BadgeHeadingLabel() {
  const styles = badgeHeadingLabelStyles();
  return (
    <div className={styles.list()}>
      <section className={styles.feature()}>
        <div className={styles.titleRow()}>
          <h3 className={styles.title()}>Scheduled posts</h3>
          <Badge>New</Badge>
        </div>
        <p className={styles.description()}>Pick a day and time, and the post goes out on its own.</p>
      </section>
      <section className={styles.feature()}>
        <div className={styles.titleRow()}>
          <h3 className={styles.title()}>Smart captions</h3>
          <Badge variant="outline">Beta</Badge>
        </div>
        <p className={styles.description()}>Draft a caption from your photo. Edit it before you post.</p>
      </section>
    </div>
  );
}
