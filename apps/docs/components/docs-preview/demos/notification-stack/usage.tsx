"use client";

import { NotificationStack } from "@cutecode/ui/tactile/notification-stack";
import { ChatRoundIcon } from "@solar-icons/react/linear/chat-round";

const notifications = [
  { id: "older", icon: ChatRoundIcon, title: "Messages", time: "2m ago", body: "Ada sent a snippet." },
  { id: "newest", icon: ChatRoundIcon, title: "Messages", time: "now", body: "Grace replied." },
];

export function NotificationStackUsage() {
  return <NotificationStack notifications={notifications} />;
}
