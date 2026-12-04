"use client";

import { Accordion, AccordionItem, AccordionPanel, AccordionTrigger } from "@cutecode/ui/components/accordion";
import { Field, FieldDescription, FieldLabel } from "@cutecode/ui/components/field";
import { Switch } from "@cutecode/ui/components/switch";
import { BellIcon } from "@solar-icons/react/linear/bell";
import { LockKeyholeIcon } from "@solar-icons/react/linear/lock-keyhole";
import type { ComponentType, SVGProps } from "react";
import { useState } from "react";
import { accordionSettingsStyles } from "./settings.style";

enum Setting {
  EmailComments = "email-comments",
  WeeklySummary = "weekly-summary",
  MentionAlerts = "mention-alerts",
  PublicProfile = "public-profile",
  ShowOnline = "show-online",
}

type SettingRow = {
  setting: Setting;
  label: string;
  description: string;
};

type SettingSection = {
  value: string;
  title: string;
  Icon: ComponentType<SVGProps<SVGSVGElement>>;
  rows: SettingRow[];
};

const sections: SettingSection[] = [
  {
    value: "notifications",
    title: "Notifications",
    Icon: BellIcon,
    rows: [
      { setting: Setting.EmailComments, label: "Comment emails", description: "Someone replies on your snippet." },
      { setting: Setting.WeeklySummary, label: "Weekly summary", description: "Views and exports, every Monday." },
      { setting: Setting.MentionAlerts, label: "Mention alerts", description: "A teammate adds your name to a note." },
    ],
  },
  {
    value: "privacy",
    title: "Privacy",
    Icon: LockKeyholeIcon,
    rows: [
      { setting: Setting.PublicProfile, label: "Public profile", description: "Anyone with your link can see it." },
      { setting: Setting.ShowOnline, label: "Show when online", description: "Teammates see a green dot." },
    ],
  },
];

const initialSettings: Record<Setting, boolean> = {
  [Setting.EmailComments]: true,
  [Setting.WeeklySummary]: false,
  [Setting.MentionAlerts]: true,
  [Setting.PublicProfile]: false,
  [Setting.ShowOnline]: true,
};

const styles = accordionSettingsStyles();

export function AccordionSettings() {
  const [settings, setSettings] = useState(initialSettings);

  function changeSetting(setting: Setting, isOn: boolean) {
    setSettings((current) => ({ ...current, [setting]: isOn }));
  }

  function summarize(rows: SettingRow[]) {
    const onCount = rows.filter((row) => settings[row.setting]).length;
    return `${onCount} of ${rows.length} on`;
  }

  return (
    <Accordion className={styles.accordion()} defaultValue={["notifications"]}>
      {sections.map((section) => (
        <AccordionItem key={section.value} value={section.value}>
          <AccordionTrigger>
            <span className={styles.trigger()}>
              <section.Icon aria-hidden="true" className={styles.icon()} />
              <span className={styles.text()}>
                {section.title}
                <span className={styles.summary()}>{summarize(section.rows)}</span>
              </span>
            </span>
          </AccordionTrigger>
          <AccordionPanel className={styles.list()}>
            {section.rows.map((row) => (
              <Field className={styles.row()} key={row.setting}>
                <div className={styles.rowText()}>
                  <FieldLabel>{row.label}</FieldLabel>
                  <FieldDescription>{row.description}</FieldDescription>
                </div>
                <Switch
                  checked={settings[row.setting]}
                  onCheckedChange={(isOn) => changeSetting(row.setting, isOn)}
                />
              </Field>
            ))}
          </AccordionPanel>
        </AccordionItem>
      ))}
    </Accordion>
  );
}
