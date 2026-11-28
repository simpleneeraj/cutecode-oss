"use client";

import { lazy, Suspense, useState } from "react";

import type { ChangeScope } from "../../types";
import type { ScopeRequest } from "../quick-event/scope";

type LazyScopeAskProps = {
  request: ScopeRequest | null;
  onChoose: (scope: ChangeScope) => void;
  onCancel: () => void;
};

const ScopeAsk = lazy(() => import("../quick-event/scope-ask").then((module) => ({ default: module.ScopeAsk })));

function LazyScopeAsk({ request, onChoose, onCancel }: LazyScopeAskProps) {
  const [hasAsked, setHasAsked] = useState(false);
  const isAsking = request !== null;
  if (isAsking && !hasAsked) {
    setHasAsked(true);
  }
  if (!isAsking && !hasAsked) {
    return null;
  }
  return (
    <Suspense fallback={null}>
      <ScopeAsk isSaving={false} onCancel={onCancel} onChoose={onChoose} request={request} />
    </Suspense>
  );
}

export { LazyScopeAsk };
