"use client";

import { useState } from "react";

import { Button } from "@cutecode/ui/components/button";
import { Card, CardDescription, CardFooter, CardHeader, CardPanel, CardTitle } from "@cutecode/ui/components/card";
import { Checkbox } from "@cutecode/ui/components/checkbox";
import { Label } from "@cutecode/ui/components/label";
import { ScrollArea } from "@cutecode/ui/components/scroll-area";

import { scrollAreaTermsStyles } from "./terms.style";

const sections = [
  {
    heading: "1. Your account",
    text: "You need an account to use Northwind. Keep your password safe and tell us if someone else gets into your account.",
  },
  {
    heading: "2. Your content",
    text: "What you upload stays yours. You give Northwind the right to store and show it so the app can work for you.",
  },
  {
    heading: "3. Payments",
    text: "Paid plans renew each month or year until you cancel. You can cancel any time in Billing, and your plan runs to the end of the period.",
  },
  {
    heading: "4. Fair use",
    text: "Don’t use Northwind to send spam, break the law or harm other people. We may pause accounts that do.",
  },
  {
    heading: "5. Changes",
    text: "When these terms change, we email you at least 30 days before the new terms start.",
  },
];

export function ScrollAreaTerms() {
  const styles = scrollAreaTermsStyles();
  const [isAgreed, setIsAgreed] = useState(false);
  const [isAccepted, setIsAccepted] = useState(false);

  return (
    <Card className={styles.card()}>
      <CardHeader>
        <CardTitle>Terms of service</CardTitle>
        <CardDescription>Updated December 1, 2026</CardDescription>
      </CardHeader>
      <CardPanel className={styles.panel()}>
        <div className={styles.body()}>
          <ScrollArea scrollFade>
            <div className={styles.sections()}>
              {sections.map((section) => (
                <section className={styles.section()} key={section.heading}>
                  <h3 className={styles.heading()}>{section.heading}</h3>
                  <p className={styles.text()}>{section.text}</p>
                </section>
              ))}
            </div>
          </ScrollArea>
        </div>
        <Label>
          <Checkbox checked={isAgreed} disabled={isAccepted} onCheckedChange={setIsAgreed} />
          I agree to the terms of service
        </Label>
      </CardPanel>
      <CardFooter className={styles.footer()}>
        <Button disabled={!isAgreed || isAccepted} onClick={() => setIsAccepted(true)}>
          Accept terms
        </Button>
        <p aria-live="polite" className={styles.status()}>
          {isAccepted && "Thanks. Your account is ready."}
        </p>
      </CardFooter>
    </Card>
  );
}
