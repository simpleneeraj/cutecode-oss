import { Notification } from "@cutecode/ui/tactile/notification";
import { Tone } from "@cutecode/ui/tactile/tone";
import { BellIcon } from "@solar-icons/react/linear/bell";
import { Fragment } from "react";

export function NotificationTones() {
  return (
    <Fragment>
      <Notification body="The default tone." icon={BellIcon} time="now" title="Neutral" tone={Tone.Neutral} />
      <Notification body="A quieter tone." icon={BellIcon} time="now" title="Gray" tone={Tone.Gray} />
      <Notification body="The accent tone." icon={BellIcon} time="now" title="Accent" tone={Tone.Accent} />
    </Fragment>
  );
}
