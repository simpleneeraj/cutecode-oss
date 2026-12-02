import { brandIcon } from "./constants";
import { brandIconStyles } from "./style";

type IconTileProps = {
  idPrefix: string;
};

type ShadowProps = {
  idPrefix: string;
  centerY: number;
  width: number;
};

const styles = brandIconStyles();

export function IconTile({ idPrefix }: IconTileProps) {
  return (
    <g>
      <defs>
        <linearGradient id={`${idPrefix}-tile`} x1="0" x2="0" y1="0" y2="1">
          <stop className={styles.tileTop()} offset="0" stopColor="currentColor" />
          <stop className={styles.tileBottom()} offset="1" stopColor="currentColor" />
        </linearGradient>
        <radialGradient id={`${idPrefix}-shadow`}>
          <stop className={styles.shadowStop()} offset="0" stopColor="currentColor" stopOpacity="0.45" />
          <stop className={styles.shadowStop()} offset="1" stopColor="currentColor" stopOpacity="0" />
        </radialGradient>
      </defs>
      <path d={brandIcon.tilePath} fill={`url(#${idPrefix}-tile)`} />
      <path className={styles.tileRim()} d={brandIcon.tilePath} strokeWidth="6" />
    </g>
  );
}

export function SoftShadow({ idPrefix, centerY, width }: ShadowProps) {
  return <ellipse cx="512" cy={centerY} fill={`url(#${idPrefix}-shadow)`} rx={width} ry="64" />;
}

export function BackCards() {
  return (
    <g>
      <g transform="rotate(-14 512 470)">
        <rect className={styles.backCard()} height="430" rx="108" width="560" x="232" y="255" />
        <rect className={styles.backRim()} height="424" rx="105" strokeWidth="6" width="554" x="235" y="258" />
      </g>
      <g transform="rotate(-4 512 490)">
        <rect className={styles.glassCard()} height="430" rx="108" width="560" x="232" y="275" />
        <rect className={styles.glassRim()} height="424" rx="105" strokeWidth="6" width="554" x="235" y="278" />
      </g>
    </g>
  );
}
