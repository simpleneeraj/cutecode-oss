"use client";

import { NotificationStack } from "@cutecode/ui/tactile/notification-stack";
import { Tone } from "@cutecode/ui/tactile/tone";
import { ShieldCheckIcon } from "@solar-icons/react/linear/shield-check";
import { ShieldWarningIcon } from "@solar-icons/react/linear/shield-warning";

const notifications = [
  {
    id: "new-device",
    icon: ShieldWarningIcon,
    tone: Tone.Gray,
    title: "Account security",
    time: "3m ago",
    body: "A new device signed in to your account from Lisbon, Portugal. If this was not you, change your password.",
  },
  {
    id: "backup",
    icon: ShieldCheckIcon,
    tone: Tone.Accent,
    title: "Northwind Cloud Backup for Teams and Workspaces",
    time: "now",
    body: "Your nightly backup of 12,480 files finished. Every project in the Design and Marketing workspaces is safe to restore.",
  },
];

export function NotificationStackLongText() {
  return <NotificationStack notifications={notifications} />;
}
