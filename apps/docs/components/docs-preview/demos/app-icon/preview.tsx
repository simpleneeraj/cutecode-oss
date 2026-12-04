"use client";

import { AppIcon } from "@cutecode/ui/tactile/app-icon";
import { Tone } from "@cutecode/ui/tactile/tone";
import { CameraIcon } from "@solar-icons/react/linear/camera";
import { HeartIcon } from "@solar-icons/react/linear/heart";
import { SettingsIcon } from "@solar-icons/react/linear/settings";
import { Fragment } from "react";

export function AppIconPreview() {
  return (
    <Fragment>
      <AppIcon icon={CameraIcon} />
      <AppIcon icon={SettingsIcon} tone={Tone.Gray} />
      <AppIcon icon={HeartIcon} tone={Tone.Accent} />
    </Fragment>
  );
}
