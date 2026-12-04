"use client";

import { Field, FieldDescription, FieldLabel } from "@cutecode/ui/components/field";
import { Switch } from "@cutecode/ui/components/switch";
import { BellIcon } from "@solar-icons/react/linear/bell";
import { ChatRoundDotsIcon } from "@solar-icons/react/linear/chat-round-dots";
import { LetterIcon } from "@solar-icons/react/linear/letter";
import { VolumeLoudIcon } from "@solar-icons/react/linear/volume-loud";
import { useState } from "react";

import { switchNotificationSettingsStyles } from "./notification-settings.style";

enum NotificationChannel {
  Mentions = "mentions",
  Sounds = "sounds",
  WeeklyEmail = "weekly-email",
}

const channels = [
  {
    channel: NotificationChannel.Mentions,
    icon: ChatRoundDotsIcon,
    title: "Mentions and replies",
    description: "When a teammate tags you or answers your comment.",
  },
  {
    channel: NotificationChannel.Sounds,
    icon: VolumeLoudIcon,
    title: "Sounds",
    description: "Play a short chime with each new alert.",
  },
  {
    channel: NotificationChannel.WeeklyEmail,
    icon: LetterIcon,
    title: "Weekly email",
    description: "A summary of your projects every Monday.",
  },
];

const initialChannels: Record<NotificationChannel, boolean> = {
  [NotificationChannel.Mentions]: true,
  [NotificationChannel.Sounds]: false,
  [NotificationChannel.WeeklyEmail]: true,
};

const styles = switchNotificationSettingsStyles();

export function SwitchNotificationSettings() {
  const [isAllowed, setIsAllowed] = useState(true);
  const [enabledChannels, setEnabledChannels] = useState(initialChannels);

  function setChannel(channel: NotificationChannel, isOn: boolean) {
    setEnabledChannels((current) => ({ ...current, [channel]: isOn }));
  }

  return (
    <div className={styles.list()}>
      <Field className={styles.row()}>
        <BellIcon aria-hidden="true" className={styles.icon()} />
        <div className={styles.text()}>
          <FieldLabel className={styles.title()}>Allow notifications</FieldLabel>
          <FieldDescription>Turn off to pause every alert below.</FieldDescription>
        </div>
        <Switch checked={isAllowed} onCheckedChange={setIsAllowed} />
      </Field>
      {channels.map((item) => (
        <Field className={styles.row()} disabled={!isAllowed} key={item.channel}>
          <item.icon aria-hidden="true" className={styles.icon()} />
          <div className={styles.text()}>
            <FieldLabel className={styles.title()}>{item.title}</FieldLabel>
            <FieldDescription>{item.description}</FieldDescription>
          </div>
          <Switch
            checked={enabledChannels[item.channel]}
            onCheckedChange={(isOn) => setChannel(item.channel, isOn)}
          />
        </Field>
      ))}
    </div>
  );
}
