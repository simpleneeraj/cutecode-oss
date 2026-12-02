"use client";

import {
  ChatCollapsibleMessage,
  ChatDatePill,
  ChatDeliveryIndicator,
  ChatDeliveryStatus,
  ChatMessage,
  ChatSide,
  ChatTypingIndicator,
  ChatUnreadDivider,
} from "@cutecode/ui/components/chat";
import { Fragment } from "react";

const statuses = [
  { status: ChatDeliveryStatus.Read, label: "Read", text: "Oat milk for you", time: "08:52" },
  { status: ChatDeliveryStatus.Delivered, label: "Delivered", text: "Two coffees?", time: "08:54" },
  { status: ChatDeliveryStatus.Sent, label: "Sent", text: "Ordering now", time: "08:55" },
  { status: ChatDeliveryStatus.Sending, label: "Sending", text: "On my way", time: "08:56" },
  { status: ChatDeliveryStatus.Failed, label: "Not sent", text: "Here!", time: "08:57" },
];

const longNote =
  "Here’s the plan for Friday. We open the doors at 9:00 and the first talk starts at 9:30. Lunch is at 12:30 in the main hall, with vegetarian and vegan options. The afternoon has two tracks: design in room A and engineering in room B. We close with a short panel at 17:00 and drinks on the roof after.";

export function ChatDelivery() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-3">
      <ChatDatePill>Yesterday</ChatDatePill>
      <ChatMessage author="Lena" side={ChatSide.Incoming}>
        <ChatCollapsibleMessage maxPreviewLength={120} text={longNote} />
      </ChatMessage>
      <ChatUnreadDivider>2 new messages</ChatUnreadDivider>
      {statuses.map((item) => (
        <ChatMessage
          footer={
            <Fragment>
              <time>{item.time}</time>
              <ChatDeliveryIndicator label={item.label} status={item.status} />
            </Fragment>
          }
          key={item.status}
          side={ChatSide.Outgoing}
        >
          {item.text}
        </ChatMessage>
      ))}
      <ChatTypingIndicator label="Lena is typing…" />
    </div>
  );
}
