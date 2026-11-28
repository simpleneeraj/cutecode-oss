import type { ReactNode } from "react";

import { FrameWidth, handheldDensity, SideButton } from "./example-id";
import { SideButtons } from "./side-buttons";
import { StatusBar } from "./status-bar";
import { deviceStyles, homeBarStyles } from "./style";

type TabletFrameProps = {
  children: ReactNode;
};

const tabletButtons = [SideButton.TopPower, SideButton.SideVolumeUp, SideButton.SideVolumeDown];

const styles = deviceStyles();

export function TabletFrame({ children }: TabletFrameProps) {
  return (
    <div className={styles.tablet()}>
      <SideButtons buttons={tabletButtons} />
      <div className={styles.tabletBezel()}>
        <span aria-hidden="true" className={styles.camera()} />
        <div data-density={handheldDensity} className={styles.tabletScreen()}>
          <StatusBar device={FrameWidth.Tablet} />
          <div className={styles.viewport()}>{children}</div>
          <span aria-hidden="true" className={homeBarStyles({ device: FrameWidth.Tablet })} />
          <span aria-hidden="true" className={styles.glare()} />
        </div>
      </div>
    </div>
  );
}
