"use client";

import { Button } from "@cutecode/ui/components/button";
import { Field, FieldDescription, FieldLabel } from "@cutecode/ui/components/field";
import { Textarea } from "@cutecode/ui/components/textarea";
import { CopyIcon } from "@solar-icons/react/linear/copy";
import { CopyCheckIcon } from "@solar-icons/react/linear/copy-check";
import { useState } from "react";

import { textareaRecoveryCodesStyles } from "./recovery-codes.style";

const recoveryCodes = ["4KQ7-M2XD", "9TRB-6HWC", "P3LZ-8VNE", "J5YA-2FQK", "R8GM-7CUT", "W6DS-4PXH"].join("\n");

const styles = textareaRecoveryCodesStyles();

export function TextareaRecoveryCodes() {
  const [isCopied, setIsCopied] = useState(false);

  async function copyCodes() {
    try {
      await navigator.clipboard.writeText(recoveryCodes);
      setIsCopied(true);
    } catch {
      setIsCopied(false);
    }
  }

  return (
    <Field className={styles.field()} name="recovery-codes">
      <FieldLabel>Recovery codes</FieldLabel>
      <Textarea className={styles.codes()} readOnly value={recoveryCodes} />
      <div className={styles.footer()}>
        <FieldDescription>Each code works once. Keep them in a password manager.</FieldDescription>
        <Button onClick={copyCodes} size="sm" variant="gray">
          {isCopied ? <CopyCheckIcon aria-hidden="true" /> : <CopyIcon aria-hidden="true" />}
          {isCopied ? "Copied" : "Copy codes"}
        </Button>
      </div>
    </Field>
  );
}
