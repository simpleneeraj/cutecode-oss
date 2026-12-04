"use client";

import { AppIcon } from "@cutecode/ui/tactile/app-icon";
import { Tone } from "@cutecode/ui/tactile/tone";
import { BellIcon } from "@solar-icons/react/linear/bell";
import { Fragment } from "react";

export function AppIconTones() {
  return (
    <Fragment>
      <AppIcon icon={BellIcon} tone={Tone.Neutral} />
      <AppIcon icon={BellIcon} tone={Tone.Gray} />
      <AppIcon icon={BellIcon} tone={Tone.Accent} />
    </Fragment>
  );
}
