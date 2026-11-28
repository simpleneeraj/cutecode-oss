import type { NowEmphasis } from "./emphasis";
import { nowLineStyles } from "./style";

type NowLineProps = {
  offset: number;
  emphasis: NowEmphasis;
  label?: string;
};

function NowLine({ offset, emphasis, label }: NowLineProps) {
  const styles = nowLineStyles({ emphasis });

  return (
    <div
      aria-hidden="true"
      className={styles.root()}
      data-slot="now-line"
      style={{ insetBlockStart: `calc(var(--hour-height) * ${offset})` }}
    >
      {label === undefined ? <span className={styles.dot()} /> : <span className={styles.pill()}>{label}</span>}
      <span className={styles.line()} />
    </div>
  );
}

export { NowLine };
