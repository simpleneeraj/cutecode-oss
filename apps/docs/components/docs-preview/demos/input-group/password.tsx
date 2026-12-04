"use client";

import { Field, FieldDescription, FieldError, FieldLabel } from "@cutecode/ui/components/field";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from "@cutecode/ui/components/input-group";
import { EyeIcon } from "@solar-icons/react/linear/eye";
import { EyeClosedIcon } from "@solar-icons/react/linear/eye-closed";
import { LockPasswordIcon } from "@solar-icons/react/linear/lock-password";
import { useState } from "react";
import { inputGroupPasswordStyles } from "./password.style";

const styles = inputGroupPasswordStyles();

const minimumLength = 8;

function checkPassword(value: unknown) {
  const text = typeof value === "string" ? value : "";
  const isLongEnough = text.length >= minimumLength;
  if (isLongEnough) {
    return null;
  }
  return `Use ${minimumLength} or more characters.`;
}

function RevealIcon({ isVisible }: { isVisible: boolean }) {
  if (isVisible) {
    return <EyeClosedIcon aria-hidden="true" />;
  }
  return <EyeIcon aria-hidden="true" />;
}

export function InputGroupPassword() {
  const [isVisible, setIsVisible] = useState(false);

  return (
    <Field className={styles.field()} name="password" validate={checkPassword} validationMode="onChange">
      <FieldLabel>New password</FieldLabel>
      <InputGroup>
        <InputGroupAddon>
          <LockPasswordIcon aria-hidden="true" />
        </InputGroupAddon>
        <InputGroupInput autoComplete="new-password" type={isVisible ? "text" : "password"} />
        <InputGroupAddon align="inline-end">
          <InputGroupButton
            aria-label={isVisible ? "Hide password" : "Show password"}
            onClick={() => setIsVisible(!isVisible)}
          >
            <RevealIcon isVisible={isVisible} />
          </InputGroupButton>
        </InputGroupAddon>
      </InputGroup>
      <FieldDescription>At least {minimumLength} characters.</FieldDescription>
      <FieldError />
    </Field>
  );
}
