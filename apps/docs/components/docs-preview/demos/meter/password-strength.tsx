"use client";

import { Field, FieldDescription, FieldLabel } from "@cutecode/ui/components/field";
import { Input } from "@cutecode/ui/components/input";
import { Meter, MeterIndicator, MeterLabel, MeterTrack, MeterValue } from "@cutecode/ui/components/meter";
import { useState } from "react";

enum Strength {
  TooShort = "Too short",
  Weak = "Weak",
  Fair = "Fair",
  Good = "Good",
  Strong = "Strong",
}

const strengthByScore = [Strength.TooShort, Strength.Weak, Strength.Fair, Strength.Good, Strength.Strong];

const indicatorClassNames: Record<Strength, string> = {
  [Strength.TooShort]: "bg-destructive",
  [Strength.Weak]: "bg-destructive",
  [Strength.Fair]: "bg-warning",
  [Strength.Good]: "bg-brand",
  [Strength.Strong]: "bg-success",
};

const passwordRules = [
  (password: string) => /[a-z]/.test(password) && /[A-Z]/.test(password),
  (password: string) => /\d/.test(password),
  (password: string) => /[^a-zA-Z\d]/.test(password),
];

const minimumLength = 8;

const highestScore = strengthByScore.length - 1;

function scorePassword(password: string) {
  const isTooShort = password.length < minimumLength;
  if (isTooShort) {
    return 0;
  }
  return 1 + passwordRules.filter((rule) => rule(password)).length;
}

function strengthFor(score: number) {
  return strengthByScore[score] ?? Strength.TooShort;
}

export function MeterPasswordStrength() {
  const [password, setPassword] = useState("");
  const score = scorePassword(password);
  const strength = strengthFor(score);

  return (
    <div className="flex w-full max-w-sm flex-col gap-4">
      <Field>
        <FieldLabel>New password</FieldLabel>
        <Input autoComplete="new-password" onValueChange={setPassword} type="password" value={password} />
        <FieldDescription>Use at least 8 characters with upper and lower case, a number and a symbol.</FieldDescription>
      </Field>
      <Meter getAriaValueText={() => strength} max={highestScore} value={score}>
        <div className="flex items-center justify-between gap-2">
          <MeterLabel>Password strength</MeterLabel>
          <MeterValue className="text-muted-foreground">{() => strength}</MeterValue>
        </div>
        <MeterTrack>
          <MeterIndicator className={indicatorClassNames[strength]} />
        </MeterTrack>
      </Meter>
    </div>
  );
}
