import { Window } from "@cutecode/ui/tactile/window";
import { CheckCircleIcon } from "@solar-icons/react/linear/check-circle";

import { windowTerminalStyles } from "./terminal.style";

const buildSteps = ["Installing 214 packages…", "Building 38 pages…", "Uploading 2.4 MB to production…"];

const styles = windowTerminalStyles();

export function WindowTerminal() {
  return (
    <div className={styles.frame()}>
      <Window title="Terminal">
        <div className={styles.log()}>
          <p className={styles.command()}>$ yarn deploy</p>
          {buildSteps.map((step) => (
            <p className={styles.line()} key={step}>
              {step}
            </p>
          ))}
          <p className={styles.done()}>
            <CheckCircleIcon aria-hidden="true" className={styles.icon()} />
            Deployed in 42s. Your site is live.
          </p>
        </div>
      </Window>
    </div>
  );
}
