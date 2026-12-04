"use client";

import { NotificationStack } from "@cutecode/ui/tactile/notification-stack";
import { ChatRoundIcon } from "@solar-icons/react/linear/chat-round";

const notifications = [{ id: "only", icon: ChatRoundIcon, title: "Messages", time: "now", body: "Grace replied." }];

export function NotificationStackSingle() {
  return <NotificationStack notifications={notifications} />;
}
