import { Separator } from "@cutecode/ui/components/separator";
import { CalendarMinimalisticIcon } from "@solar-icons/react/linear/calendar-minimalistic";
import { ClockCircleIcon } from "@solar-icons/react/linear/clock-circle";
import { separatorPostMetaStyles } from "./post-meta.style";

const styles = separatorPostMetaStyles();

export function SeparatorPostMeta() {
  return (
    <article className={styles.article()}>
      <h3 className={styles.title()}>How we cut our build time in half</h3>
      <div className={styles.meta()}>
        <span>Maya Chen</span>
        <Separator className={styles.line()} orientation="vertical" />
        <span className={styles.item()}>
          <CalendarMinimalisticIcon aria-hidden="true" className={styles.icon()} />
          <time dateTime="2026-11-28">Nov 28, 2026</time>
        </span>
        <Separator className={styles.line()} orientation="vertical" />
        <span className={styles.item()}>
          <ClockCircleIcon aria-hidden="true" className={styles.icon()} />6 min read
        </span>
      </div>
    </article>
  );
}
