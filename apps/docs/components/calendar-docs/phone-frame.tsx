import type { ReactNode } from "react";

import { FrameWidth, handheldDensity, SideButton } from "./example-id";
import { SideButtons } from "./side-buttons";
import { StatusBar } from "./status-bar";
import { deviceStyles, homeBarStyles } from "./style";

type PhoneFrameProps = {
  children: ReactNode;
};

const phoneButtons = [SideButton.Mute, SideButton.VolumeUp, SideButton.VolumeDown, SideButton.Power];

const styles = deviceStyles();

export function PhoneFrame({ children }: PhoneFrameProps) {
  return (
    <div className={styles.phone()}>
      <SideButtons buttons={phoneButtons} />
      <div className={styles.phoneBezel()}>
        <div data-density={handheldDensity} className={styles.phoneScreen()}>
          <StatusBar device={FrameWidth.Phone} />
          <span aria-hidden="true" className={styles.island()} />
          <div className={styles.viewport()}>{children}</div>
          <span aria-hidden="true" className={homeBarStyles({ device: FrameWidth.Phone })} />
          <span aria-hidden="true" className={styles.glare()} />
        </div>
      </div>
    </div>
  );
}
