import { StatusBadge } from "@cutecode/ui/tactile/status-badge";
import { BellIcon } from "@solar-icons/react/linear/bell";
import { ClockCircleIcon } from "@solar-icons/react/linear/clock-circle";
import { Fragment } from "react";

export function StatusBadgeIcons() {
  return (
    <Fragment>
      <StatusBadge>Default check</StatusBadge>
      <StatusBadge icon={ClockCircleIcon}>Pending</StatusBadge>
      <StatusBadge icon={BellIcon}>Muted</StatusBadge>
    </Fragment>
  );
}
