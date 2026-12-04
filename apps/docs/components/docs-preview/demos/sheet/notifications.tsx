"use client";

import { Avatar, AvatarFallback } from "@cutecode/ui/components/avatar";
import { Badge } from "@cutecode/ui/components/badge";
import { Button } from "@cutecode/ui/components/button";
import {
  Sheet,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetPanel,
  SheetPopup,
  SheetTitle,
  SheetTrigger,
} from "@cutecode/ui/components/sheet";
import { BellIcon } from "@solar-icons/react/linear/bell";
import { CheckReadIcon } from "@solar-icons/react/linear/check-read";
import { useState } from "react";
import { sheetNotificationsStyles } from "./notifications.style";

const styles = sheetNotificationsStyles();

type Notification = {
  id: string;
  initials: string;
  person: string;
  action: string;
  time: string;
  isUnread: boolean;
};

const firstNotifications: Notification[] = [
  {
    id: "1",
    initials: "AR",
    person: "Ana Ribeiro",
    action: "commented on Checkout redesign",
    time: "2 min ago",
    isUnread: true,
  },
  {
    id: "2",
    initials: "JK",
    person: "Jonas Keller",
    action: "assigned you Fix the invoice export",
    time: "18 min ago",
    isUnread: true,
  },
  {
    id: "3",
    initials: "LS",
    person: "Lena Schmidt",
    action: "invited you to the Q1 roadmap",
    time: "1 hour ago",
    isUnread: true,
  },
  {
    id: "4",
    initials: "TO",
    person: "Tomi Okafor",
    action: "approved your pull request #482",
    time: "3 hours ago",
    isUnread: false,
  },
  {
    id: "5",
    initials: "MP",
    person: "Maya Patel",
    action: "mentioned you in Weekly design review",
    time: "Yesterday",
    isUnread: false,
  },
  {
    id: "6",
    initials: "DC",
    person: "Diego Castro",
    action: "moved Pricing page to Done",
    time: "Yesterday",
    isUnread: false,
  },
  {
    id: "7",
    initials: "AR",
    person: "Ana Ribeiro",
    action: "shared Brand colors with the team",
    time: "Monday",
    isUnread: false,
  },
  {
    id: "8",
    initials: "JK",
    person: "Jonas Keller",
    action: "replied to your comment on Onboarding",
    time: "Monday",
    isUnread: false,
  },
];

function markRead(notifications: Notification[], id: string) {
  return notifications.map((item) => (item.id === id ? { ...item, isUnread: false } : item));
}

function markAllRead(notifications: Notification[]) {
  return notifications.map((item) => ({ ...item, isUnread: false }));
}

function NotificationRow({ notification, onRead }: { notification: Notification; onRead: () => void }) {
  return (
    <button className={styles.row()} onClick={onRead} type="button">
      <Avatar>
        <AvatarFallback>{notification.initials}</AvatarFallback>
      </Avatar>
      <span className={styles.text()}>
        <span className={styles.message()} data-unread={notification.isUnread || undefined}>
          {notification.isUnread && <span className={styles.hidden()}>Unread: </span>}
          <span className={styles.person()}>{notification.person}</span> {notification.action}
        </span>
        <span className={styles.time()}>{notification.time}</span>
      </span>
      <span aria-hidden="true" className={styles.dot()} data-unread={notification.isUnread || undefined} />
    </button>
  );
}

export function SheetNotifications() {
  const [notifications, setNotifications] = useState(firstNotifications);
  const unreadCount = notifications.filter((item) => item.isUnread).length;
  const hasUnread = unreadCount > 0;

  return (
    <Sheet>
      <SheetTrigger
        className={styles.trigger()}
        render={<Button aria-label={`Notifications, ${unreadCount} unread`} size="icon" variant="gray" />}
      >
        <BellIcon aria-hidden="true" />
        {hasUnread && (
          <Badge className={styles.count()} size="sm" variant="destructive">
            {unreadCount}
          </Badge>
        )}
      </SheetTrigger>
      <SheetPopup>
        <SheetHeader>
          <SheetTitle>Notifications</SheetTitle>
          <SheetDescription>{hasUnread ? `${unreadCount} unread` : "You’re all caught up."}</SheetDescription>
        </SheetHeader>
        <SheetPanel>
          <ul className={styles.list()}>
            {notifications.map((notification) => (
              <li key={notification.id}>
                <NotificationRow
                  notification={notification}
                  onRead={() => setNotifications((current) => markRead(current, notification.id))}
                />
              </li>
            ))}
          </ul>
        </SheetPanel>
        <SheetFooter variant="bare">
          <Button
            disabled={!hasUnread}
            onClick={() => setNotifications((current) => markAllRead(current))}
            variant="gray"
          >
            <CheckReadIcon aria-hidden="true" />
            Mark all as read
          </Button>
        </SheetFooter>
      </SheetPopup>
    </Sheet>
  );
}
