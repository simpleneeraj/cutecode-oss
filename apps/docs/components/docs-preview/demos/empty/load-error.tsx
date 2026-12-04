"use client";

import { Button } from "@cutecode/ui/components/button";
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@cutecode/ui/components/empty";
import { CloudCrossIcon } from "@solar-icons/react/linear/cloud-cross";
import { useTransition } from "react";

const retryDelay = 1500;

function loadFiles() {
  return new Promise<void>((resolve) => setTimeout(resolve, retryDelay));
}

export function EmptyLoadError() {
  const [isRetrying, startRetry] = useTransition();

  return (
    <Empty>
      <EmptyHeader>
        <EmptyMedia variant="icon">
          <CloudCrossIcon aria-hidden="true" />
        </EmptyMedia>
        <EmptyTitle>Couldn’t load your files</EmptyTitle>
        <EmptyDescription>Check your connection, then try again. Nothing was deleted.</EmptyDescription>
      </EmptyHeader>
      <EmptyContent>
        <Button loading={isRetrying} onClick={() => startRetry(loadFiles)} variant="gray">
          Try again
        </Button>
      </EmptyContent>
    </Empty>
  );
}
