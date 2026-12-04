"use client";

import { NotificationStack } from "@cutecode/ui/tactile/notification-stack";
import { Tone } from "@cutecode/ui/tactile/tone";
import { CardReceiveIcon } from "@solar-icons/react/linear/card-receive";
import { DeliveryIcon } from "@solar-icons/react/linear/delivery";
import { LetterUnreadIcon } from "@solar-icons/react/linear/letter-unread";

const mail = [
  {
    id: "invoice",
    icon: LetterUnreadIcon,
    tone: Tone.Gray,
    title: "Northwind Billing",
    time: "1h ago",
    body: "Invoice INV-2041 for $480.00 is ready.",
  },
  {
    id: "offsite",
    icon: LetterUnreadIcon,
    tone: Tone.Gray,
    title: "Priya Shah",
    time: "40m ago",
    body: "Offsite plan for March, please add your dates.",
  },
  {
    id: "contract",
    icon: LetterUnreadIcon,
    tone: Tone.Gray,
    title: "Leo Park",
    time: "5m ago",
    body: "Signed contract attached. Ready for review.",
  },
];

const orders = [
  {
    id: "shipped",
    icon: DeliveryIcon,
    tone: Tone.Neutral,
    title: "Orders",
    time: "2h ago",
    body: "Order 3317 has shipped.",
  },
  {
    id: "out-for-delivery",
    icon: DeliveryIcon,
    tone: Tone.Neutral,
    title: "Orders",
    time: "20m ago",
    body: "Order 3317 is out for delivery.",
  },
];

const bank = [
  {
    id: "payment",
    icon: CardReceiveIcon,
    tone: Tone.Accent,
    title: "Bank",
    time: "now",
    body: "You received $1,240.00 from Acme Studio.",
  },
];

export function NotificationStackGrouped() {
  return (
    <div className="flex w-full min-w-0 flex-col items-center gap-6">
      <NotificationStack notifications={bank} />
      <NotificationStack notifications={mail} />
      <NotificationStack notifications={orders} />
    </div>
  );
}
