"use client";

import { type RefObject, type UIEvent, useCallback, useRef, useState } from "react";

const followDistance = 64;

function readDistanceFromEnd(viewport: HTMLElement) {
  return viewport.scrollHeight - viewport.scrollTop - viewport.clientHeight;
}

function readScrollBehavior(): ScrollBehavior {
  const isReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  return isReducedMotion ? "auto" : "smooth";
}

function followViewportEnd(viewport: HTMLDivElement, isAtEnd: RefObject<boolean>) {
  viewport.scrollTop = viewport.scrollHeight;
  const followEnd = () => {
    if (isAtEnd.current) {
      viewport.scrollTop = viewport.scrollHeight;
    }
  };
  const observer = new ResizeObserver(followEnd);
  observer.observe(viewport);
  const content = viewport.firstElementChild;
  if (content) {
    observer.observe(content);
  }
  return () => observer.disconnect();
}

export function useChatScroll() {
  const viewportElement = useRef<HTMLDivElement | null>(null);
  const isAtEnd = useRef(true);
  const isJumping = useRef(false);
  const [isJumpVisible, setJumpVisible] = useState(false);

  const attachViewport = useCallback((viewport: HTMLDivElement | null) => {
    viewportElement.current = viewport;
    if (!viewport) {
      return;
    }
    return followViewportEnd(viewport, isAtEnd);
  }, []);

  function onScroll(event: UIEvent<HTMLDivElement>) {
    const isNearEnd = readDistanceFromEnd(event.currentTarget) < followDistance;
    isJumping.current = isJumping.current && !isNearEnd;
    if (isJumping.current) {
      return;
    }
    isAtEnd.current = isNearEnd;
    setJumpVisible(!isNearEnd);
  }

  function scrollToLatest() {
    const viewport = viewportElement.current;
    isAtEnd.current = true;
    isJumping.current = true;
    viewport?.scrollTo({ top: viewport.scrollHeight, behavior: readScrollBehavior() });
  }

  return { attachViewport, isJumpVisible, onScroll, scrollToLatest };
}

export type ChatScroll = ReturnType<typeof useChatScroll>;
