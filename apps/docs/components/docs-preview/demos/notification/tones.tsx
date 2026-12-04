"use client";

import { Notification } from "@cutecode/ui/tactile/notification";
import { Tone } from "@cutecode/ui/tactile/tone";
import { CalendarIcon } from "@solar-icons/react/linear/calendar";
import { ChatRoundIcon } from "@solar-icons/react/linear/chat-round";
import { CloudCheckIcon } from "@solar-icons/react/linear/cloud-check";
import { Fragment } from "react";

export function NotificationTones() {
  return (
    <Fragment>
      <Notification
        body="Design review starts in 10 minutes."
        icon={CalendarIcon}
        time="9:50"
        title="Calendar"
        tone={Tone.Neutral}
      />
      <Notification
        body="Last night's backup finished. 2,418 files saved."
        icon={CloudCheckIcon}
        time="3:00"
        title="Backups"
        tone={Tone.Gray}
      />
      <Notification
        body="Maya: Can you look at the new pricing page?"
        icon={ChatRoundIcon}
        time="now"
        title="Messages"
        tone={Tone.Accent}
      />
    </Fragment>
  );
}
