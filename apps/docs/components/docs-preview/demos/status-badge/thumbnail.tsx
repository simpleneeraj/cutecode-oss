"use client";

import { StatusBadge } from "@cutecode/ui/tactile/status-badge";
import { Tone } from "@cutecode/ui/tactile/tone";
import { BellIcon } from "@solar-icons/react/linear/bell";
import { Fragment } from "react";

export function StatusBadgeThumbnail() {
  return (
    <Fragment>
      <StatusBadge tone={Tone.Accent}>Deployed</StatusBadge>
      <StatusBadge icon={BellIcon} tone={Tone.Gray}>
        Needs review
      </StatusBadge>
    </Fragment>
  );
}
