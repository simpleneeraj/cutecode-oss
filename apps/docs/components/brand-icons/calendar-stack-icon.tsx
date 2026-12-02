import { useId } from "react";

import { brandIcon } from "./constants";
import { BackCards, IconTile, SoftShadow } from "./icon-tile";
import { brandIconStyles } from "./style";

const styles = brandIconStyles();

const cellColumns = [324, 452, 580];
const cellRows = [522, 632];

function CalendarCells() {
  return cellRows.flatMap((y, row) =>
    cellColumns.map((x, column) => {
      const isToday = row === 0 && column === 1;
      return (
        <rect
          className={isToday ? styles.accent() : styles.cell()}
          height="84"
          key={`${x}-${y}`}
          rx="28"
          width="112"
          x={x}
          y={y}
        />
      );
    }),
  );
}

export function CalendarStackIcon() {
  const idPrefix = useId();

  return (
    <svg aria-hidden="true" className={styles.root()} viewBox={brandIcon.viewBox}>
      <IconTile idPrefix={idPrefix} />
      <SoftShadow centerY={820} idPrefix={idPrefix} width={330} />
      <BackCards />
      <g transform="rotate(5 512 530)">
        <rect className={styles.frontCard()} height="500" rx="116" width="500" x="262" y="300" />
        <path className={styles.ink()} d="M378 300H646A116 116 0 0 1 762 416V440H262V416A116 116 0 0 1 378 300Z" />
        <rect className={styles.inkLabel()} height="28" rx="14" width="110" x="344" y="358" />
        <rect className={styles.inkLabelSoft()} height="28" rx="14" width="64" x="474" y="358" />
        <CalendarCells />
        <rect className={styles.frontRim()} height="494" rx="113" strokeWidth="6" width="494" x="265" y="303" />
      </g>
    </svg>
  );
}
