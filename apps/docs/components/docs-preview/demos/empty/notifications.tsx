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
import { Frame, FrameHeader, FramePanel, FrameTitle } from "@cutecode/ui/components/frame";
import { CheckCircleIcon } from "@solar-icons/react/linear/check-circle";
import { useRef, useState } from "react";
import { flushSync } from "react-dom";

const startingNotifications = [
  { id: "reply", text: "Maya replied to your comment on Pricing page", time: "2m" },
  { id: "deploy", text: "Marketing site finished deploying", time: "1h" },
  { id: "invite", text: "Leo joined the Design team", time: "Yesterday" },
];

function CaughtUp({ onUndo }: { onUndo: () => void }) {
  return (
    <Empty className="py-8 md:py-10">
      <EmptyHeader>
        <EmptyMedia variant="icon">
          <CheckCircleIcon aria-hidden="true" />
        </EmptyMedia>
        <EmptyTitle>You’re all caught up</EmptyTitle>
        <EmptyDescription>New replies, mentions and invites show up here.</EmptyDescription>
      </EmptyHeader>
      <EmptyContent>
        <Button onClick={onUndo} ref={(node) => node?.focus()} variant="gray">
          Undo
        </Button>
      </EmptyContent>
    </Empty>
  );
}

export function EmptyNotifications() {
  const [notifications, setNotifications] = useState(startingNotifications);
  const hasNotifications = notifications.length > 0;
  const markAllButtonRef = useRef<HTMLButtonElement>(null);

  function restoreNotifications() {
    flushSync(() => setNotifications(startingNotifications));
    markAllButtonRef.current?.focus();
  }

  return (
    <Frame className="w-full max-w-md min-w-0">
      <FrameHeader className="flex items-center justify-between">
        <FrameTitle>Notifications</FrameTitle>
        <Button
          disabled={!hasNotifications}
          onClick={() => setNotifications([])}
          ref={markAllButtonRef}
          size="sm"
          variant="ghost"
        >
          Mark all as read
        </Button>
      </FrameHeader>
      {hasNotifications ? (
        notifications.map((notification) => (
          <FramePanel className="flex min-w-0 items-center justify-between gap-4" key={notification.id}>
            <span className="min-w-0 text-sm">{notification.text}</span>
            <span className="shrink-0 text-sm text-muted-foreground">{notification.time}</span>
          </FramePanel>
        ))
      ) : (
        <FramePanel>
          <CaughtUp onUndo={restoreNotifications} />
        </FramePanel>
      )}
    </Frame>
  );
}
