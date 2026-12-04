"use client";

import { Card, CardDescription, CardHeader, CardPanel, CardTitle } from "@cutecode/ui/components/card";
import { Field, FieldDescription, FieldLabel } from "@cutecode/ui/components/field";
import { Switch } from "@cutecode/ui/components/switch";
import { useState } from "react";
import { cardNotificationsStyles } from "./notifications.style";

enum NotificationKind {
  Comments = "comments",
  Mentions = "mentions",
  WeeklySummary = "weekly-summary",
  ProductNews = "product-news",
}

const notifications = [
  { kind: NotificationKind.Comments, label: "Comments", description: "Someone replies on a snippet you made." },
  { kind: NotificationKind.Mentions, label: "Mentions", description: "A teammate adds your name to a note." },
  { kind: NotificationKind.WeeklySummary, label: "Weekly summary", description: "Views and exports, every Monday." },
  { kind: NotificationKind.ProductNews, label: "Product news", description: "New features, about once a month." },
];

const initialPreferences: Record<NotificationKind, boolean> = {
  [NotificationKind.Comments]: true,
  [NotificationKind.Mentions]: true,
  [NotificationKind.WeeklySummary]: false,
  [NotificationKind.ProductNews]: false,
};

const styles = cardNotificationsStyles();

export function CardNotifications() {
  const [preferences, setPreferences] = useState(initialPreferences);

  function setPreference(kind: NotificationKind, isOn: boolean) {
    setPreferences((current) => ({ ...current, [kind]: isOn }));
  }

  return (
    <Card className={styles.card()}>
      <CardHeader>
        <CardTitle>Email notifications</CardTitle>
        <CardDescription>Choose what lands in your inbox.</CardDescription>
      </CardHeader>
      <CardPanel className={styles.list()}>
        {notifications.map((notification) => (
          <Field className={styles.row()} key={notification.kind}>
            <div className={styles.text()}>
              <FieldLabel>{notification.label}</FieldLabel>
              <FieldDescription>{notification.description}</FieldDescription>
            </div>
            <Switch
              checked={preferences[notification.kind]}
              onCheckedChange={(isOn) => setPreference(notification.kind, isOn)}
            />
          </Field>
        ))}
      </CardPanel>
    </Card>
  );
}
