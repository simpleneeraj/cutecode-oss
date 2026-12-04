import { Window } from "@cutecode/ui/tactile/window";

import { windowLongTitleStyles } from "./long-title.style";

const totals = [
  { label: "Revenue", value: "$48,200" },
  { label: "New customers", value: "312" },
  { label: "Refunds", value: "$1,140" },
];

const styles = windowLongTitleStyles();

export function WindowLongTitle() {
  return (
    <div className={styles.frame()}>
      <Window title="Quarterly revenue report, July to September 2026.xlsx">
        <dl className={styles.list()}>
          {totals.map((total) => (
            <div className={styles.row()} key={total.label}>
              <dt className={styles.label()}>{total.label}</dt>
              <dd className={styles.value()}>{total.value}</dd>
            </div>
          ))}
        </dl>
      </Window>
    </div>
  );
}
