import { useId } from "react";

import { brandIcon } from "./constants";
import { BackCards, IconTile, SoftShadow } from "./icon-tile";
import { brandIconStyles } from "./style";

const styles = brandIconStyles();

export function ComponentStackIcon() {
  const idPrefix = useId();

  return (
    <svg aria-hidden="true" className={styles.root()} viewBox={brandIcon.viewBox}>
      <IconTile idPrefix={idPrefix} />
      <SoftShadow centerY={790} idPrefix={idPrefix} width={330} />
      <BackCards />
      <g transform="rotate(6 512 530)">
        <rect className={styles.frontCard()} height="420" rx="108" width="560" x="232" y="320" />
        <rect className={styles.frontRim()} height="414" rx="105" strokeWidth="6" width="554" x="235" y="323" />
        <rect className={styles.strongLine()} height="36" rx="18" width="220" x="300" y="392" />
        <rect className={styles.softLine()} height="32" rx="16" width="150" x="300" y="448" />
        <rect className={styles.accent()} height="112" rx="56" width="200" x="548" y="382" />
        <circle className={styles.accentInk()} cx="692" cy="438" r="42" />
        <rect className={styles.ink()} height="124" rx="62" width="424" x="300" y="536" />
        <rect className={styles.inkLabel()} height="28" rx="14" width="184" x="420" y="584" />
      </g>
    </svg>
  );
}
