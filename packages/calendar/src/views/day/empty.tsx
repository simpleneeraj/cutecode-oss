import { CalendarMinimalisticIcon } from "@solar-icons/react/linear/calendar-minimalistic";

import { dayCopy } from "./model";
import { dayEmptyStyles } from "./style";

type DayEmptyProps = {
  canCreate: boolean;
};

const styles = dayEmptyStyles();

function DayEmpty({ canCreate }: DayEmptyProps) {
  return (
    <div className={styles.root()} data-slot="day-empty">
      <CalendarMinimalisticIcon aria-hidden="true" className={styles.icon()} />
      <p className={styles.title()}>{dayCopy.nothingPlanned}</p>
      {canCreate && (
        <p className={styles.hint()}>
          <span className={styles.clickHint()}>{dayCopy.clickHint}</span>
          <span className={styles.tapHint()}>{dayCopy.tapHint}</span>
        </p>
      )}
    </div>
  );
}

export { DayEmpty };
