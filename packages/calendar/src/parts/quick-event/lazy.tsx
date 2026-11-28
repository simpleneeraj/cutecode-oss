"use client";

import { lazy, Suspense, useState, type ComponentProps } from "react";

import type { QuickEvent as QuickEventPart } from ".";

type LazyQuickEventProps = ComponentProps<typeof QuickEventPart>;

const QuickEvent = lazy(() => import(".").then((module) => ({ default: module.QuickEvent })));

function LazyQuickEvent(props: LazyQuickEventProps) {
  const [hasOpened, setHasOpened] = useState(false);
  const isOpen = props.session.target !== null;
  if (isOpen && !hasOpened) {
    setHasOpened(true);
  }
  if (!isOpen && !hasOpened) {
    return null;
  }
  return (
    <Suspense fallback={null}>
      <QuickEvent {...props} />
    </Suspense>
  );
}

export { LazyQuickEvent };
