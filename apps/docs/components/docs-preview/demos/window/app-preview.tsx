"use client";

import { Field, FieldDescription, FieldLabel } from "@cutecode/ui/components/field";
import { Switch } from "@cutecode/ui/components/switch";
import { Window } from "@cutecode/ui/tactile/window";
import { ChatRoundDotsIcon } from "@solar-icons/react/linear/chat-round-dots";
import { LetterIcon } from "@solar-icons/react/linear/letter";
import { MoonSleepIcon } from "@solar-icons/react/linear/moon-sleep";
import { useState } from "react";

import { windowAppPreviewStyles } from "./app-preview.style";

enum Setting {
  Mentions = "mentions",
  WeeklyEmail = "weekly-email",
  QuietHours = "quiet-hours",
}

const settings = [
  {
    setting: Setting.Mentions,
    icon: ChatRoundDotsIcon,
    title: "Mentions and replies",
    description: "When a teammate tags you or answers your comment.",
  },
  {
    setting: Setting.WeeklyEmail,
    icon: LetterIcon,
    title: "Weekly email",
    description: "A summary of your projects every Monday.",
  },
  {
    setting: Setting.QuietHours,
    icon: MoonSleepIcon,
    title: "Quiet hours",
    description: "Hold alerts from 10 PM to 7 AM.",
  },
];

const initialSettings: Record<Setting, boolean> = {
  [Setting.Mentions]: true,
  [Setting.WeeklyEmail]: false,
  [Setting.QuietHours]: true,
};

const styles = windowAppPreviewStyles();

export function WindowAppPreview() {
  const [enabledSettings, setEnabledSettings] = useState(initialSettings);

  function setSetting(setting: Setting, isOn: boolean) {
    setEnabledSettings((current) => ({ ...current, [setting]: isOn }));
  }

  return (
    <div className={styles.frame()}>
      <Window title="Notifications">
        <div className={styles.list()}>
          {settings.map((item) => (
            <Field className={styles.row()} key={item.setting}>
              <item.icon aria-hidden="true" className={styles.icon()} />
              <div className={styles.text()}>
                <FieldLabel className={styles.title()}>{item.title}</FieldLabel>
                <FieldDescription>{item.description}</FieldDescription>
              </div>
              <Switch
                checked={enabledSettings[item.setting]}
                onCheckedChange={(isOn) => setSetting(item.setting, isOn)}
              />
            </Field>
          ))}
        </div>
      </Window>
    </div>
  );
}
