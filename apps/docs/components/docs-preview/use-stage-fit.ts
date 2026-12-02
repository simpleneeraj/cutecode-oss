"use client";

import { type CSSProperties, useCallback, useState } from "react";

type FitStyle = CSSProperties & Record<"--fit-scale", number>;

type Size = {
  width: number;
  height: number;
};

const fit = {
  fullScale: 1,
  scaleSteps: 1000,
  scaleProperty: "--fit-scale",
};

function readAppliedScale(stage: HTMLElement) {
  const applied = Number.parseFloat(stage.style.getPropertyValue(fit.scaleProperty));
  const isUsable = Number.isFinite(applied) && applied > 0;
  return isUsable ? applied : fit.fullScale;
}

function measureContent(stage: HTMLElement, content: Element): Size {
  const applied = readAppliedScale(stage);
  const rects = [content, ...content.children].map((element) => element.getBoundingClientRect());
  const left = Math.min(...rects.map((rect) => rect.left));
  const right = Math.max(...rects.map((rect) => rect.right));
  const top = Math.min(...rects.map((rect) => rect.top));
  const bottom = Math.max(...rects.map((rect) => rect.bottom));
  return { width: (right - left) / applied, height: (bottom - top) / applied };
}

function fitScale(stage: HTMLElement, content: Element) {
  const isHidden = stage.clientWidth === 0 || stage.clientHeight === 0;
  if (isHidden) {
    return fit.fullScale;
  }
  const natural = measureContent(stage, content);
  const isEmpty = natural.width === 0 || natural.height === 0;
  if (isEmpty) {
    return fit.fullScale;
  }
  const scale = Math.min(fit.fullScale, stage.clientWidth / natural.width, stage.clientHeight / natural.height);
  return Math.floor(scale * fit.scaleSteps) / fit.scaleSteps;
}

export function useStageFit() {
  const [scale, setScale] = useState(fit.fullScale);

  const measure = useCallback((stage: HTMLDivElement | null) => {
    const content = stage?.firstElementChild;
    const isMounted = stage !== null && content instanceof Element;
    if (!isMounted) {
      return;
    }
    const observer = new ResizeObserver(() => setScale(fitScale(stage, content)));
    observer.observe(stage);
    observer.observe(content);
    return () => observer.disconnect();
  }, []);

  const style: FitStyle = { "--fit-scale": scale };

  return { measure, style };
}
