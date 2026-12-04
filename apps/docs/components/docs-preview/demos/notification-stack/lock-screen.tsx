"use client";

import { NotificationStack } from "@cutecode/ui/tactile/notification-stack";
import { Tone } from "@cutecode/ui/tactile/tone";
import { CalendarMarkIcon } from "@solar-icons/react/linear/calendar-mark";
import { ChatRoundIcon } from "@solar-icons/react/linear/chat-round";
import { DeliveryIcon } from "@solar-icons/react/linear/delivery";
import { LockKeyholeMinimalisticIcon } from "@solar-icons/react/linear/lock-keyhole-minimalistic";

import { notificationStackLockScreenStyles } from "./lock-screen.style";

const notifications = [
  {
    id: "delivery",
    icon: DeliveryIcon,
    tone: Tone.Neutral,
    title: "Orders",
    time: "25m ago",
    body: "Your desk lamp is out for delivery. It arrives by 6 PM.",
  },
  {
    id: "standup",
    icon: CalendarMarkIcon,
    tone: Tone.Gray,
    title: "Calendar",
    time: "10m ago",
    body: "Design review starts at 9:55 in Room 4.",
  },
  {
    id: "maya",
    icon: ChatRoundIcon,
    tone: Tone.Accent,
    title: "Maya Chen",
    time: "now",
    body: "Running 10 minutes late. Can you order me a flat white?",
  },
];

export function NotificationStackLockScreen() {
  const styles = notificationStackLockScreenStyles();

  return (
    <div className={styles.screen()}>
      <div className={styles.clock()}>
        <LockKeyholeMinimalisticIcon aria-hidden="true" className={styles.lock()} />
        <span className={styles.date()}>Friday, December 4</span>
        <span className={styles.time()}>9:41</span>
      </div>
      <NotificationStack notifications={notifications} />
    </div>
  );
}
