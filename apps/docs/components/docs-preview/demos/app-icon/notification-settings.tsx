"use client";

import { Field, FieldDescription, FieldLabel } from "@cutecode/ui/components/field";
import { Switch } from "@cutecode/ui/components/switch";
import { AppIcon } from "@cutecode/ui/tactile/app-icon";
import { AppIconSize } from "@cutecode/ui/tactile/app-icon/style";
import { Tone } from "@cutecode/ui/tactile/tone";
import { CalendarIcon } from "@solar-icons/react/linear/calendar";
import { ChatRoundIcon } from "@solar-icons/react/linear/chat-round";
import { GalleryIcon } from "@solar-icons/react/linear/gallery";
import { LetterIcon } from "@solar-icons/react/linear/letter";

import { appIconNotificationSettingsStyles } from "./notification-settings.style";

const appSettings = [
  {
    name: "mail",
    title: "Mail",
    description: "New email from your contacts.",
    icon: LetterIcon,
    tone: Tone.Accent,
    isOn: true,
  },
  {
    name: "calendar",
    title: "Calendar",
    description: "Event alerts 10 minutes before.",
    icon: CalendarIcon,
    tone: Tone.Neutral,
    isOn: true,
  },
  {
    name: "messages",
    title: "Messages",
    description: "Replies and mentions in group chats.",
    icon: ChatRoundIcon,
    tone: Tone.Neutral,
    isOn: false,
  },
  {
    name: "photos",
    title: "Photos",
    description: "Memories from this day in past years.",
    icon: GalleryIcon,
    tone: Tone.Gray,
    isOn: false,
  },
];

const styles = appIconNotificationSettingsStyles();

export function AppIconNotificationSettings() {
  return (
    <div className={styles.root()}>
      <p className={styles.heading()}>Notifications</p>
      <div className={styles.rows()}>
        {appSettings.map((setting) => (
          <Field className={styles.row()} key={setting.name} name={setting.name}>
            <AppIcon icon={setting.icon} size={AppIconSize.Small} tone={setting.tone} />
            <div className={styles.text()}>
              <FieldLabel>{setting.title}</FieldLabel>
              <FieldDescription className={styles.description()}>{setting.description}</FieldDescription>
            </div>
            <Switch defaultChecked={setting.isOn} />
          </Field>
        ))}
      </div>
    </div>
  );
}
