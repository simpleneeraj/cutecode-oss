"use client";

import { Button } from "@cutecode/ui/components/button";
import { NotificationStack } from "@cutecode/ui/tactile/notification-stack";
import { Tone } from "@cutecode/ui/tactile/tone";
import { ChatRoundIcon } from "@solar-icons/react/linear/chat-round";
import { ChatRoundUnreadIcon } from "@solar-icons/react/linear/chat-round-unread";
import { CheckReadIcon } from "@solar-icons/react/linear/check-read";
import { useState } from "react";

const messages = [
  { id: "maya", title: "Maya Chen", body: "Are we still on for lunch at 12:30?" },
  { id: "leo", title: "Leo Park", body: "Pushed the fix for the login bug." },
  { id: "priya", title: "Priya Shah", body: "Can you review my slides before 3 PM?" },
  { id: "sam", title: "Sam Ortiz", body: "The client approved the new logo." },
  { id: "ana", title: "Ana Silva", body: "Running late, start the call without me." },
];

const minutesPerMessage = 2;

function timeAgo(position: number) {
  if (position === 0) {
    return "now";
  }
  return `${position * minutesPerMessage}m ago`;
}

function describeUnread(count: number) {
  if (count === 0) {
    return "You’re all caught up.";
  }
  if (count === 1) {
    return "1 unread message";
  }
  return `${count} unread messages`;
}

export function NotificationStackInbox() {
  const [receivedCount, setReceivedCount] = useState(2);
  const [readIds, setReadIds] = useState<string[]>([]);
  const unread = messages.slice(0, receivedCount).filter((message) => !readIds.includes(message.id));
  const notifications = unread.map((message, index) => ({
    ...message,
    icon: ChatRoundIcon,
    tone: Tone.Accent,
    time: timeAgo(unread.length - 1 - index),
  }));
  const newest = unread.at(-1);
  const hasMoreMessages = receivedCount < messages.length;

  function markNewestAsRead() {
    if (newest === undefined) {
      return;
    }
    setReadIds([...readIds, newest.id]);
  }

  return (
    <div className="flex w-full min-w-0 flex-col items-center gap-4">
      <NotificationStack notifications={notifications} />
      <p aria-live="polite" className="text-subheadline text-muted-foreground">
        {describeUnread(notifications.length)}
      </p>
      <div className="flex flex-wrap justify-center gap-2">
        <Button disabled={!hasMoreMessages} onClick={() => setReceivedCount(receivedCount + 1)} variant="gray">
          <ChatRoundUnreadIcon aria-hidden="true" />
          Receive message
        </Button>
        <Button disabled={newest === undefined} onClick={markNewestAsRead} variant="gray">
          <CheckReadIcon aria-hidden="true" />
          Mark as read
        </Button>
      </div>
    </div>
  );
}
