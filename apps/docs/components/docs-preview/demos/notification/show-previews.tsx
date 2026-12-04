"use client";

import { Field, FieldDescription, FieldLabel } from "@cutecode/ui/components/field";
import { Switch } from "@cutecode/ui/components/switch";
import { Notification } from "@cutecode/ui/tactile/notification";
import { Tone } from "@cutecode/ui/tactile/tone";
import { LetterIcon } from "@solar-icons/react/linear/letter";
import { useState } from "react";

import { notificationShowPreviewsStyles } from "./show-previews.style";

const message = {
  sender: "Priya Shah",
  preview: "Invoice 2047 is attached. Payment is due on 18 December.",
  hidden: "New email",
};

const styles = notificationShowPreviewsStyles();

export function NotificationShowPreviews() {
  const [showsPreviews, setShowsPreviews] = useState(true);
  const body = showsPreviews ? `${message.sender}: ${message.preview}` : message.hidden;

  return (
    <div className={styles.panel()}>
      <Field className={styles.row()}>
        <div className={styles.text()}>
          <FieldLabel>Show previews</FieldLabel>
          <FieldDescription>Show who wrote and the first line on the lock screen.</FieldDescription>
        </div>
        <Switch checked={showsPreviews} onCheckedChange={setShowsPreviews} />
      </Field>
      <Notification body={body} icon={LetterIcon} time="now" title="Mail" tone={Tone.Accent} />
    </div>
  );
}
