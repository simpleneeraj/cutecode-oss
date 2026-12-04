"use client";

import { NotificationStack } from "@cutecode/ui/tactile/notification-stack";
import { Tone } from "@cutecode/ui/tactile/tone";
import { CalendarIcon } from "@solar-icons/react/linear/calendar";
import { ChatRoundIcon } from "@solar-icons/react/linear/chat-round";
import { CodeIcon } from "@solar-icons/react/linear/code";

const notifications = [
  { id: "build", icon: CodeIcon, tone: Tone.Neutral, title: "Build", time: "5m ago", body: "Your export finished." },
  {
    id: "calendar",
    icon: CalendarIcon,
    tone: Tone.Gray,
    title: "Calendar",
    time: "2m ago",
    body: "Review starts soon.",
  },
  {
    id: "messages",
    icon: ChatRoundIcon,
    tone: Tone.Accent,
    title: "Messages",
    time: "now",
    body: "Ada sent a snippet.",
  },
];

export function NotificationStackPreview() {
  return <NotificationStack notifications={notifications} />;
}
