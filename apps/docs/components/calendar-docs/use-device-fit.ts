"use client";

import { type CSSProperties, useCallback, useState, useSyncExternalStore } from "react";

type DeviceBox = {
  availableWidth: number;
  deviceWidth: number;
  deviceHeight: number;
};

type FitStyle = CSSProperties & Record<"--device-scale" | "--fit-height", number | string>;

const fit = {
  viewportShare: 0.7,
  fullScale: 1,
  scaleSteps: 1000,
  scaleProperty: "--device-scale",
};

function subscribeToResize(onChange: () => void) {
  window.addEventListener("resize", onChange);
  return () => window.removeEventListener("resize", onChange);
}

function readHeightBudget() {
  return Math.round(window.innerHeight * fit.viewportShare);
}

function readServerHeightBudget() {
  return null;
}

function readAppliedScale(stage: HTMLElement) {
  const applied = Number.parseFloat(stage.style.getPropertyValue(fit.scaleProperty));
  return Number.isFinite(applied) ? applied : fit.fullScale;
}

function measureBox(stage: HTMLElement, device: Element): DeviceBox {
  const applied = readAppliedScale(stage);
  const deviceRect = device.getBoundingClientRect();
  return {
    availableWidth: Math.floor(stage.getBoundingClientRect().width),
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
    previous.deviceWidth === next.deviceWidth &&
    previous.deviceHeight === next.deviceHeight
  );
}

function fitScale(box: DeviceBox | null, heightBudget: number | null) {
  if (box === null || box.deviceWidth === 0 || box.deviceHeight === 0) {
    return fit.fullScale;
  }
  const heightRatio = heightBudget === null ? fit.fullScale : heightBudget / box.deviceHeight;
  const scale = Math.min(fit.fullScale, box.availableWidth / box.deviceWidth, heightRatio);
  return Math.floor(scale * fit.scaleSteps) / fit.scaleSteps;
}

export function useDeviceFit() {
  const heightBudget = useSyncExternalStore(subscribeToResize, readHeightBudget, readServerHeightBudget);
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
    "--device-scale": fitScale(box, heightBudget),
    "--fit-height": heightBudget === null ? "none" : `${heightBudget}px`,
  };

  return { measure, style };
}
