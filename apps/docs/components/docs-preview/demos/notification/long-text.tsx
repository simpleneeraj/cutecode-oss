"use client";

import { Notification } from "@cutecode/ui/tactile/notification";
import { Tone } from "@cutecode/ui/tactile/tone";
import { DangerTriangleIcon } from "@solar-icons/react/linear/danger-triangle";

export function NotificationLongText() {
  return (
    <Notification
      body="The nightly build for the marketing site failed on step 4 of 6. Two tests timed out while loading the pricing page, and nothing was deployed. Open the build log to see which tests failed."
      icon={DangerTriangleIcon}
      time="2m ago"
      title="Build failed on marketing-site, production branch"
      tone={Tone.Gray}
    />
  );
}
