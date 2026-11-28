"use client";

import { useReducedMotion } from "motion/react";
import { use, useCallback, useState } from "react";

import { DragContext } from "../drag/context";
import { useScrollAreaRef } from "../drag/source";
import type { GridModel } from "./model";

const revealShare = 1 / 3;

type Reveal = {
  isDone: boolean;
};

function revealWhenScrollable(element: HTMLElement, top: number, isInstant: boolean, reveal: Reveal): ResizeObserver {
  const observer = new ResizeObserver(() => {
    const isScroller = element.scrollHeight > element.clientHeight;
    if (!isScroller) {
      return;
    }
    const target = Math.max(0, top - element.clientHeight * revealShare);
    element.scrollTo({ top: target, behavior: isInstant ? "instant" : "smooth" });
    reveal.isDone = true;
    observer.disconnect();
  });
  observer.observe(element);
  return observer;
}

export function useGridScrollRef(model: GridModel) {
  const reduceMotion = useReducedMotion() ?? false;
  const autoScrollRef = useScrollAreaRef(use(DragContext)?.gridId ?? null);
  const [reveal] = useState<Reveal>(() => ({ isDone: false }));
  const { scrollStart } = model;
  const top = scrollStart === null || reveal.isDone ? null : scrollStart * model.blockView.hourHeight;
  return useCallback(
    (element: HTMLDivElement | null) => {
      const stopAutoScroll = autoScrollRef(element);
      if (element === null || top === null) {
        return stopAutoScroll;
      }
      const observer = revealWhenScrollable(element, top, reduceMotion, reveal);
      return () => {
        observer.disconnect();
        stopAutoScroll?.();
      };
    },
    [reveal, top, reduceMotion, autoScrollRef],
  );
}
