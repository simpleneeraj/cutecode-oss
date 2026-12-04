"use client";

import { Button } from "@cutecode/ui/components/button";
import { Checkbox } from "@cutecode/ui/components/checkbox";
import { CheckboxGroup } from "@cutecode/ui/components/checkbox-group";
import { Label } from "@cutecode/ui/components/label";
import { useState } from "react";

import { checkboxGroupCookiePreferencesStyles } from "./cookie-preferences.style";

enum Cookie {
  Necessary = "necessary",
  Preferences = "preferences",
  Analytics = "analytics",
  Marketing = "marketing",
}

const cookieOptions = [
  {
    value: Cookie.Necessary,
    label: "Strictly necessary",
    description: "Keeps you signed in and your cart saved. Always on.",
  },
  { value: Cookie.Preferences, label: "Preferences", description: "Remembers your language and theme." },
  { value: Cookie.Analytics, label: "Analytics", description: "Counts visits so the team can see which pages help." },
  { value: Cookie.Marketing, label: "Marketing", description: "Lets ads on other sites match what you viewed here." },
];

const allCookies = cookieOptions.map((option) => option.value);
const styles = checkboxGroupCookiePreferencesStyles();

export function CheckboxGroupCookiePreferences() {
  const [cookies, setCookies] = useState<string[]>([Cookie.Necessary, Cookie.Preferences]);

  return (
    <div className={styles.panel()}>
      <div className={styles.heading()}>
        <p className={styles.title()}>Cookie settings</p>
        <p className={styles.description()}>Choose which cookies this site can use. Change it any time in the footer.</p>
      </div>
      <CheckboxGroup aria-label="Cookies" className={styles.group()} onValueChange={setCookies} value={cookies}>
        {cookieOptions.map((option) => (
          <Label className={styles.item()} key={option.value}>
            <Checkbox disabled={option.value === Cookie.Necessary} value={option.value} />
            <span className={styles.itemText()}>
              {option.label}
              <span className={styles.itemDescription()}>{option.description}</span>
            </span>
          </Label>
        ))}
      </CheckboxGroup>
      <div className={styles.actions()}>
        <Button onClick={() => setCookies([Cookie.Necessary])} variant="gray">
          Reject all
        </Button>
        <Button onClick={() => setCookies(allCookies)} variant="gray">
          Accept all
        </Button>
        <Button>Save choices</Button>
      </div>
    </div>
  );
}
