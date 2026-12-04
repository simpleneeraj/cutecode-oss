"use client";

import { Field, FieldDescription, FieldLabel } from "@cutecode/ui/components/field";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
  InputGroupText,
} from "@cutecode/ui/components/input-group";
import { Spinner } from "@cutecode/ui/components/spinner";
import { CheckCircleIcon } from "@solar-icons/react/linear/check-circle";
import { CloseCircleIcon } from "@solar-icons/react/linear/close-circle";
import { useState, useTransition } from "react";
import { spinnerUsernameCheckStyles } from "./username-check.style";

enum UsernameStatus {
  Idle = "idle",
  Checking = "checking",
  Available = "available",
  Taken = "taken",
}

const takenUsernames = ["admin", "design", "neeraj", "support"];
const checkDelay = 800;
const styles = spinnerUsernameCheckStyles();

function waitForServer() {
  return new Promise<void>((resolve) => setTimeout(resolve, checkDelay));
}

function cleanUsername(value: string) {
  return value.toLowerCase().replace(/[^a-z0-9-]/g, "");
}

function readStatus(username: string, checkedUsername: string, isChecking: boolean) {
  if (username.length === 0) {
    return UsernameStatus.Idle;
  }
  const isStale = isChecking || checkedUsername !== username;
  if (isStale) {
    return UsernameStatus.Checking;
  }
  const isTaken = takenUsernames.includes(username);
  if (isTaken) {
    return UsernameStatus.Taken;
  }
  return UsernameStatus.Available;
}

const statusIcons = {
  [UsernameStatus.Idle]: null,
  [UsernameStatus.Checking]: <Spinner aria-hidden="true" />,
  [UsernameStatus.Available]: <CheckCircleIcon aria-hidden="true" className={styles.available()} />,
  [UsernameStatus.Taken]: <CloseCircleIcon aria-hidden="true" className={styles.taken()} />,
};

function readMessage(status: UsernameStatus, username: string) {
  const messages = {
    [UsernameStatus.Idle]: "Use lowercase letters, numbers and dashes.",
    [UsernameStatus.Checking]: "Checking if it is free…",
    [UsernameStatus.Available]: `@${username} is free.`,
    [UsernameStatus.Taken]: `@${username} is taken. Try another one.`,
  };
  return messages[status];
}

export function SpinnerUsernameCheck() {
  const [username, setUsername] = useState("");
  const [checkedUsername, setCheckedUsername] = useState("");
  const [isChecking, startChecking] = useTransition();
  const status = readStatus(username, checkedUsername, isChecking);

  function changeUsername(value: string) {
    const nextUsername = cleanUsername(value);
    setUsername(nextUsername);
    startChecking(async () => {
      await waitForServer();
      startChecking(() => setCheckedUsername(nextUsername));
    });
  }

  return (
    <Field className={styles.field()}>
      <FieldLabel>Username</FieldLabel>
      <InputGroup>
        <InputGroupAddon>
          <InputGroupText>@</InputGroupText>
        </InputGroupAddon>
        <InputGroupInput
          autoComplete="username"
          onValueChange={changeUsername}
          placeholder="maya-chen"
          spellCheck={false}
          type="text"
          value={username}
        />
        <InputGroupAddon align="inline-end">{statusIcons[status]}</InputGroupAddon>
      </InputGroup>
      <FieldDescription aria-live="polite" className={styles.message()}>
        {readMessage(status, username)}
      </FieldDescription>
    </Field>
  );
}
