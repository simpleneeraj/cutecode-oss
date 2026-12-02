import { ComponentStackIcon } from "@/components/brand-icons/component-stack-icon";

import { siteHeaderStyles } from "./style";

const styles = siteHeaderStyles();

export function BrandMark() {
  return (
    <span className={styles.brand()}>
      <span className={styles.brandIcon()}>
        <ComponentStackIcon />
      </span>
      Cute UI
    </span>
  );
}
