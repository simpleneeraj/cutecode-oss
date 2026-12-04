"use client";

import { Notification } from "@cutecode/ui/tactile/notification";
import { Tone } from "@cutecode/ui/tactile/tone";
import { ChatRoundIcon } from "@solar-icons/react/linear/chat-round";

export function NotificationPreview() {
  return (
    <Notification
      body="Grace left a comment on your snippet."
      icon={ChatRoundIcon}
      time="now"
      title="Messages"
      tone={Tone.Accent}
    />
  );
}
