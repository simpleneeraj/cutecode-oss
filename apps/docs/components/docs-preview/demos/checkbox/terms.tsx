"use client";

import { Button } from "@cutecode/ui/components/button";
import { Checkbox } from "@cutecode/ui/components/checkbox";
import { Label } from "@cutecode/ui/components/label";
import { useId, useState } from "react";

import { checkboxTermsStyles } from "./terms.style";

enum SignUpStatus {
  Idle = "idle",
  Missing = "missing",
  Created = "created",
}

const statusMessages = {
  [SignUpStatus.Idle]: "",
  [SignUpStatus.Missing]: "Agree to the terms to create your account.",
  [SignUpStatus.Created]: "Your account is ready.",
};

export function CheckboxTerms() {
  const messageId = useId();
  const [agreed, setAgreed] = useState(false);
  const [status, setStatus] = useState(SignUpStatus.Idle);
  const styles = checkboxTermsStyles({ status });
  const missing = status === SignUpStatus.Missing;

  function changeAgreement(checked: boolean) {
    setAgreed(checked);
    setStatus(SignUpStatus.Idle);
  }

  function createAccount() {
    setStatus(agreed ? SignUpStatus.Created : SignUpStatus.Missing);
  }

  return (
    <div className={styles.root()}>
      <div className={styles.agreement()}>
        <Label className={styles.label()}>
          <Checkbox
            aria-describedby={messageId}
            aria-invalid={missing}
            checked={agreed}
            onCheckedChange={changeAgreement}
          />
          I agree to the Terms of Service and the Privacy Policy
        </Label>
        <p aria-live="polite" className={styles.message()} id={messageId}>
          {statusMessages[status]}
        </p>
      </div>
      <Button onClick={createAccount}>Create account</Button>
    </div>
  );
}
