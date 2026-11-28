import type { ReactNode } from "react";

import { galleryStyles } from "./style";

type PreviewSpotProps = {
  children: ReactNode;
};

const styles = galleryStyles();

export function PreviewSpot({ children }: PreviewSpotProps) {
  return <div className={styles.spot()}>{children}</div>;
}
