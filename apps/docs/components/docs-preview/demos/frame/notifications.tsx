"use client";

import { Frame, FrameDescription, FrameHeader, FramePanel, FrameTitle } from "@cutecode/ui/components/frame";
import { Label } from "@cutecode/ui/components/label";
import { Switch } from "@cutecode/ui/components/switch";
import { useState } from "react";

enum NotificationKind {
  Comments = "comments",
  Mentions = "mentions",
  Digest = "digest",
}

const notificationSettings = [
  { kind: NotificationKind.Comments, label: "Comments", description: "Someone replies to your snippet." },
  { kind: NotificationKind.Mentions, label: "Mentions", description: "Someone tags you in a team folder." },
  { kind: NotificationKind.Digest, label: "Weekly digest", description: "A Monday summary of team activity." },
];

const initialChoices: Record<NotificationKind, boolean> = {
  [NotificationKind.Comments]: true,
  [NotificationKind.Mentions]: true,
  [NotificationKind.Digest]: false,
};

export function FrameNotifications() {
  const [choices, setChoices] = useState(initialChoices);

  function updateChoice(kind: NotificationKind, checked: boolean) {
    setChoices((current) => ({ ...current, [kind]: checked }));
  }

  return (
    <Frame className="w-full max-w-md min-w-0">
      <FrameHeader>
        <FrameTitle>Email notifications</FrameTitle>
        <FrameDescription>Pick what lands in your inbox.</FrameDescription>
      </FrameHeader>
      {notificationSettings.map((setting) => (
        <FramePanel key={setting.kind}>
          <Label className="flex w-full items-center justify-between gap-4">
            <span className="flex min-w-0 flex-col gap-1">
              <span>{setting.label}</span>
              <span className="text-sm font-normal text-muted-foreground">{setting.description}</span>
            </span>
            <Switch
              checked={choices[setting.kind]}
              onCheckedChange={(checked) => updateChoice(setting.kind, checked)}
            />
          </Label>
        </FramePanel>
      ))}
    </Frame>
  );
}
