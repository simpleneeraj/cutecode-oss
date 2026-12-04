"use client";

import { Notification } from "@cutecode/ui/tactile/notification";
import { BellIcon } from "@solar-icons/react/linear/bell";

export function NotificationUsage() {
  return <Notification body="Your export finished." icon={BellIcon} time="2m ago" title="Exports" />;
}
