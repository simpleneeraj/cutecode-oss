"use client";

import { startTransition, useCallback, useState, type RefObject } from "react";

import { CalendarLayout, layoutOf, widthLayoutOf } from "./layout";
import { viewportQueries } from "./use-is-phone";

function observeLayout(element: HTMLElement, onLayout: (layout: CalendarLayout) => void) {
  const shortLandscape = window.matchMedia(viewportQueries.phoneLandscape);
  const measure = () => {
    const width = element.clientWidth;
    const isHidden = width === 0;
    if (isHidden) {
      return;
    }
    const layout = layoutOf(widthLayoutOf(width), shortLandscape.matches);
    startTransition(() => onLayout(layout));
  };
  measure();
  const observer = new ResizeObserver(measure);
  observer.observe(element);
  shortLandscape.addEventListener("change", measure);
  return () => {
    observer.disconnect();
    shortLandscape.removeEventListener("change", measure);
  };
}

export function useCalendarLayout(rootRef: RefObject<HTMLElement | null>) {
  const [measuredLayout, setLayout] = useState<CalendarLayout>();
  const measureRef = useCallback(
    (element: HTMLDivElement | null) => {
      if (element === null) {
        return;
      }
      rootRef.current = element;
      const stopObserving = observeLayout(element, setLayout);
      return () => {
        stopObserving();
        rootRef.current = null;
      };
    },
    [rootRef],
  );
  return { layout: measuredLayout ?? CalendarLayout.Desktop, isMeasured: measuredLayout !== undefined, measureRef };
}
