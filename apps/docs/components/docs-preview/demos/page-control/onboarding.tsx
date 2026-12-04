"use client";

import { Button } from "@cutecode/ui/components/button";
import { PageControl } from "@cutecode/ui/tactile/page-control";
import { BellIcon } from "@solar-icons/react/linear/bell";
import { CalendarAddIcon } from "@solar-icons/react/linear/calendar-add";
import { UsersGroupRoundedIcon } from "@solar-icons/react/linear/users-group-rounded";
import { useState } from "react";

import { pageControlOnboardingStyles } from "./onboarding.style";

const steps = [
  {
    icon: CalendarAddIcon,
    title: "Plan your week",
    body: "Add events, set the time and pick a calendar for each one.",
  },
  {
    icon: UsersGroupRoundedIcon,
    title: "Share with your team",
    body: "Invite people to see and edit the same calendar.",
  },
  {
    icon: BellIcon,
    title: "Get reminders on time",
    body: "Choose when each reminder arrives, so nothing slips.",
  },
];

const lastStep = steps.length - 1;

const styles = pageControlOnboardingStyles();

export function PageControlOnboarding() {
  const [current, setCurrent] = useState(0);
  const step = steps[current];
  const isLastStep = current === lastStep;
  const StepIcon = step.icon;

  function goForward() {
    setCurrent(isLastStep ? 0 : current + 1);
  }

  return (
    <div className={styles.root()}>
      <div aria-live="polite" className={styles.step()}>
        <span className={styles.badge()}>
          <StepIcon aria-hidden="true" className={styles.icon()} />
        </span>
        <p className={styles.title()}>{step.title}</p>
        <p className={styles.body()}>{step.body}</p>
      </div>
      <PageControl count={steps.length} current={current} />
      <div className={styles.footer()}>
        <Button disabled={isLastStep} onClick={() => setCurrent(lastStep)} size="sm" variant="plain">
          Skip
        </Button>
        <Button onClick={goForward} size="sm">
          {isLastStep ? "Get started" : "Next"}
        </Button>
      </div>
    </div>
  );
}
