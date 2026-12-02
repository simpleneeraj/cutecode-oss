"use client";

import { type CSSProperties, useCallback, useState } from "react";

type DeviceBox = {
  availableWidth: number;
  availableHeight: number;
  deviceWidth: number;
  deviceHeight: number;
};

type FitStyle = CSSProperties & Record<"--device-scale" | "--fit-height", number | string>;

const fit = {
  fullScale: 1,
  scaleSteps: 1000,
  scaleProperty: "--device-scale",
};

function readAppliedScale(stage: HTMLElement) {
  const applied = Number.parseFloat(stage.style.getPropertyValue(fit.scaleProperty));
  return Number.isFinite(applied) ? applied : fit.fullScale;
}

function measureBox(stage: HTMLElement, device: Element): DeviceBox {
  const applied = readAppliedScale(stage);
  const deviceRect = device.getBoundingClientRect();
  const stageRect = stage.getBoundingClientRect();
  return {
    availableWidth: Math.floor(stageRect.width),
    availableHeight: Math.floor(stageRect.height),
    deviceWidth: Math.round(deviceRect.width / applied),
    deviceHeight: Math.round(deviceRect.height / applied),
  };
}

function isSameBox(previous: DeviceBox | null, next: DeviceBox) {
  if (previous === null) {
    return false;
  }
  return (
    previous.availableWidth === next.availableWidth &&
    previous.availableHeight === next.availableHeight &&
    previous.deviceWidth === next.deviceWidth &&
    previous.deviceHeight === next.deviceHeight
  );
}

function fitScale(box: DeviceBox | null) {
  if (box === null || box.deviceWidth === 0 || box.deviceHeight === 0) {
    return fit.fullScale;
  }
  const scale = Math.min(fit.fullScale, box.availableWidth / box.deviceWidth, box.availableHeight / box.deviceHeight);
  return Math.floor(scale * fit.scaleSteps) / fit.scaleSteps;
}

export function useDeviceFit() {
  const [box, setBox] = useState<DeviceBox | null>(null);

  const measure = useCallback((stage: HTMLDivElement | null) => {
    const device = stage?.firstElementChild;
    const isMounted = stage !== null && device instanceof Element;
    if (!isMounted) {
      return;
    }
    const observer = new ResizeObserver(() => {
      const next = measureBox(stage, device);
      setBox((previous) => (isSameBox(previous, next) ? previous : next));
    });
    observer.observe(stage);
    observer.observe(device);
    return () => observer.disconnect();
  }, []);

  const style: FitStyle = {
    "--device-scale": fitScale(box),
    "--fit-height": box === null ? "none" : `${box.availableHeight}px`,
  };

  return { measure, style };
}
