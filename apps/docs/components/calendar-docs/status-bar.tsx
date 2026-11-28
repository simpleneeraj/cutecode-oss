import { type HandheldDevice, SignalLevel } from "./example-id";
import { deviceStyles, signalBarStyles, statusBarStyles } from "./style";

type StatusBarProps = {
  device: HandheldDevice;
};

const statusTime = "9:41";

const styles = deviceStyles();

export function StatusBar({ device }: StatusBarProps) {
  return (
    <div aria-hidden="true" className={statusBarStyles({ device })}>
      <span>{statusTime}</span>
      <span className={styles.status()}>
        <span className={styles.signal()}>
          {Object.values(SignalLevel).map((level) => (
            <span className={signalBarStyles({ level })} key={level} />
          ))}
        </span>
        <span className={styles.battery()}>
          <span className={styles.batteryLevel()} />
        </span>
      </span>
    </div>
  );
}
