"use client";

import { Card, CardDescription, CardHeader, CardPanel, CardTitle } from "@cutecode/ui/components/card";
import { ButtonPair } from "@cutecode/ui/tactile/button-pair";
import { useState } from "react";

import { buttonPairCookieConsentStyles } from "./cookie-consent.style";

enum CookieChoice {
  Unset = "unset",
  Accepted = "accepted",
  Rejected = "rejected",
}

const choiceMessages: Record<CookieChoice, string> = {
  [CookieChoice.Unset]: "Change this any time in Privacy settings.",
  [CookieChoice.Accepted]: "All cookies on. Change this any time in Privacy settings.",
  [CookieChoice.Rejected]: "Only needed cookies on. Change this any time in Privacy settings.",
};

const styles = buttonPairCookieConsentStyles();

export function ButtonPairCookieConsent() {
  const [choice, setChoice] = useState(CookieChoice.Unset);

  return (
    <Card className={styles.card()}>
      <CardHeader>
        <CardTitle>Cookies on this site</CardTitle>
        <CardDescription>
          Needed cookies keep you signed in. Optional cookies count visits so the team can see which pages help.
        </CardDescription>
      </CardHeader>
      <CardPanel className={styles.panel()}>
        <ButtonPair
          label="Cookie choice"
          onPrimaryClick={() => setChoice(CookieChoice.Accepted)}
          onSecondaryClick={() => setChoice(CookieChoice.Rejected)}
          primary="Accept all"
          secondary="Reject all"
        />
        <span aria-live="polite" className={styles.status()}>
          {choiceMessages[choice]}
        </span>
      </CardPanel>
    </Card>
  );
}
