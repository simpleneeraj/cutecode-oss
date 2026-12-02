"use client";

import { type ReactNode, ViewTransition } from "react";

import { type ExampleId, FrameWidth } from "./example-id";
import { PhoneFrame } from "./phone-frame";
import { ExamplePreview } from "./previews";
import { deviceStyles, fitStyles } from "./style";
import { TabletFrame } from "./tablet-frame";
import { useDeviceFit } from "./use-device-fit";

type PreviewFrameProps = {
  id: ExampleId;
  variant?: string;
  width?: FrameWidth;
};

type DeviceFitProps = {
  width: FrameWidth;
  children: ReactNode;
};

const device = deviceStyles();

function DeviceFit({ width, children }: DeviceFitProps) {
  const { measure, style } = useDeviceFit();
  return (
    <div className={device.fit()} ref={measure} style={style}>
      <div className={fitStyles({ device: width })}>{children}</div>
    </div>
  );
}

function DeviceFrame({ id, variant, width = FrameWidth.Desktop }: PreviewFrameProps) {
  const isPhone = width === FrameWidth.Phone;
  if (isPhone) {
    return (
      <PhoneFrame>
        <ExamplePreview id={id} variant={variant} />
      </PhoneFrame>
    );
  }
  const isTablet = width === FrameWidth.Tablet;
  if (isTablet) {
    return (
      <TabletFrame>
        <ExamplePreview id={id} variant={variant} />
      </TabletFrame>
    );
  }
  return <ExamplePreview id={id} variant={variant} />;
}

export function PreviewFrame({ id, variant, width = FrameWidth.Desktop }: PreviewFrameProps) {
  return (
    <ViewTransition key={width}>
      <div className={device.shell()}>
        <DeviceFit width={width}>
          <DeviceFrame id={id} variant={variant} width={width} />
        </DeviceFit>
      </div>
    </ViewTransition>
  );
}
