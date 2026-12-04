"use client";

import type { ReactNode } from "react";
import { useState } from "react";

import { Button } from "@cutecode/ui/components/button";
import { Card, CardAction, CardDescription, CardHeader, CardTitle } from "@cutecode/ui/components/card";
import { ScrollArea } from "@cutecode/ui/components/scroll-area";
import { BillCheckIcon } from "@solar-icons/react/linear/bill-check";
import { ChatRoundDotsIcon } from "@solar-icons/react/linear/chat-round-dots";
import { DangerTriangleIcon } from "@solar-icons/react/linear/danger-triangle";
import { RocketIcon } from "@solar-icons/react/linear/rocket";
import { UserPlusIcon } from "@solar-icons/react/linear/user-plus";

import { scrollAreaNotificationsStyles } from "./notifications.style";

type Notification = {
  id: string;
  icon: ReactNode;
  title: string;
  detail: string;
  time: string;
};

const notifications: Notification[] = [
  { id: "deploy", icon: <RocketIcon aria-hidden="true" />, title: "Deploy finished", detail: "Version 2.8 is live on production.", time: "2 min ago" },
  { id: "comment", icon: <ChatRoundDotsIcon aria-hidden="true" />, title: "Maya replied to you", detail: "“Looks good. Ship it after the review.”", time: "18 min ago" },
  { id: "invite", icon: <UserPlusIcon aria-hidden="true" />, title: "Omar joined Northwind", detail: "He accepted your invite as an admin.", time: "1 h ago" },
  { id: "payment", icon: <BillCheckIcon aria-hidden="true" />, title: "Payment received", detail: "Invoice 1042 for $480 is paid.", time: "3 h ago" },
  { id: "usage", icon: <DangerTriangleIcon aria-hidden="true" />, title: "Storage almost full", detail: "You have used 9.2 GB of 10 GB.", time: "Yesterday" },
  { id: "review", icon: <ChatRoundDotsIcon aria-hidden="true" />, title: "Lena asked for a review", detail: "Pricing page copy, round two.", time: "Yesterday" },
];

const startingUnread = new Set(["deploy", "comment", "invite"]);

export function ScrollAreaNotifications() {
  const styles = scrollAreaNotificationsStyles();
  const [unreadIds, setUnreadIds] = useState(startingUnread);
  const hasUnread = unreadIds.size > 0;

  return (
    <Card className={styles.card()}>
      <CardHeader>
        <CardTitle>Notifications</CardTitle>
        <CardDescription aria-live="polite">{unreadIds.size} unread</CardDescription>
        <CardAction>
          <Button disabled={!hasUnread} onClick={() => setUnreadIds(new Set())} size="sm" variant="ghost">
            Mark all as read
          </Button>
        </CardAction>
      </CardHeader>
      <div className={styles.body()}>
        <ScrollArea scrollbarGutter>
          <ul className={styles.list()}>
            {notifications.map((notification) => {
              const isUnread = unreadIds.has(notification.id);
              return (
                <li className={styles.item()} key={notification.id}>
                  <span className={styles.icon()}>{notification.icon}</span>
                  <div className={styles.text()}>
                    <p className={styles.title()}>{notification.title}</p>
                    <p className={styles.detail()}>{notification.detail}</p>
                    <p className={styles.time()}>{notification.time}</p>
                  </div>
                  {isUnread && (
                    <span className={styles.unreadDot()}>
                      <span className={styles.hiddenLabel()}>Unread</span>
                    </span>
                  )}
                </li>
              );
            })}
          </ul>
        </ScrollArea>
      </div>
    </Card>
  );
}
