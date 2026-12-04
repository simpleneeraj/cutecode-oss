"use client";

import { StatusBadge } from "@cutecode/ui/tactile/status-badge";
import { BellOffIcon } from "@solar-icons/react/linear/bell-off";
import { ClockCircleIcon } from "@solar-icons/react/linear/clock-circle";
import { Fragment } from "react";

export function StatusBadgeIcons() {
  return (
    <Fragment>
      <StatusBadge>Deployed</StatusBadge>
      <StatusBadge icon={ClockCircleIcon}>Pending</StatusBadge>
      <StatusBadge icon={BellOffIcon}>Muted</StatusBadge>
    </Fragment>
  );
}
