"use client";

import { Button } from "@cutecode/ui/components/button";
import {
  Progress,
  ProgressIndicator,
  ProgressLabel,
  ProgressTrack,
  ProgressValue,
} from "@cutecode/ui/components/progress";
import { useState } from "react";

import { progressSetupStepsStyles } from "./setup-steps.style";

const setupSteps = [
  { title: "Name your workspace", hint: "Your team sees this name on every invite." },
  { title: "Invite your team", hint: "Add people by email. You can do it later too." },
  { title: "Connect your calendar", hint: "Pull in meetings so nothing gets booked twice." },
  { title: "Pick a plan", hint: "Start free and upgrade when your team grows." },
];

function describeStep(step: number) {
  return `Step ${step} of ${setupSteps.length}`;
}

export function ProgressSetupSteps() {
  const [stepIndex, setStepIndex] = useState(0);
  const styles = progressSetupStepsStyles();
  const step = stepIndex + 1;
  const currentStep = setupSteps[stepIndex];
  const isFirstStep = stepIndex === 0;
  const isLastStep = step === setupSteps.length;

  return (
    <div className={styles.root()}>
      <Progress getAriaValueText={() => describeStep(step)} max={setupSteps.length} value={step}>
        <div className={styles.top()}>
          <ProgressLabel>Set up your workspace</ProgressLabel>
          <ProgressValue className={styles.value()}>{() => describeStep(step)}</ProgressValue>
        </div>
        <ProgressTrack>
          <ProgressIndicator />
        </ProgressTrack>
      </Progress>
      <div className={styles.body()}>
        <span className={styles.title()}>{currentStep.title}</span>
        <span className={styles.hint()}>{currentStep.hint}</span>
      </div>
      <div className={styles.actions()}>
        <Button disabled={isFirstStep} onClick={() => setStepIndex(stepIndex - 1)} variant="gray">
          Back
        </Button>
        <Button disabled={isLastStep} onClick={() => setStepIndex(stepIndex + 1)}>
          Next step
        </Button>
      </div>
    </div>
  );
}
