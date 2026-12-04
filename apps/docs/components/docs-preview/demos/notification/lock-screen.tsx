"use client";

import { Notification } from "@cutecode/ui/tactile/notification";
import { Tone } from "@cutecode/ui/tactile/tone";
import { ChatRoundIcon } from "@solar-icons/react/linear/chat-round";
import { DeliveryIcon } from "@solar-icons/react/linear/delivery";
import { WalletIcon } from "@solar-icons/react/linear/wallet";

import { notificationLockScreenStyles } from "./lock-screen.style";

const notifications = [
  {
    id: "messages",
    icon: ChatRoundIcon,
    tone: Tone.Accent,
    title: "Messages",
    time: "now",
    body: "Leo: Running 5 minutes late. Grab us a table?",
  },
  {
    id: "delivery",
    icon: DeliveryIcon,
    tone: Tone.Neutral,
    title: "Orders",
    time: "12m ago",
    body: "Your desk lamp is out for delivery. It should arrive by 2pm.",
  },
  {
    id: "wallet",
    icon: WalletIcon,
    tone: Tone.Gray,
    title: "Wallet",
    time: "1h ago",
    body: "You paid $4.50 at Blue Bottle Coffee.",
  },
];

const styles = notificationLockScreenStyles();

export function NotificationLockScreen() {
  return (
    <div className={styles.screen()}>
      <div className={styles.clock()}>
        <span className={styles.date()}>Friday, 4 December</span>
        <span className={styles.time()}>9:41</span>
      </div>
      <ol aria-label="Notifications" className={styles.list()}>
        {notifications.map(({ id, ...notification }) => (
          <li className={styles.item()} key={id}>
            <Notification {...notification} />
          </li>
        ))}
      </ol>
    </div>
  );
}
