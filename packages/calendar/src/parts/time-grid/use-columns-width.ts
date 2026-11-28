"use client";

import { useCallback, useState } from "react";

export function useColumnsWidth() {
  const [width, setWidth] = useState<number | null>(null);
  const columnsRef = useCallback((element: HTMLDivElement | null) => {
    if (element === null) {
      return;
    }
    const observer = new ResizeObserver(([entry]) => {
      if (entry !== undefined) {
        setWidth(Math.round(entry.contentRect.width));
      }
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);
  return { width, columnsRef };
}
