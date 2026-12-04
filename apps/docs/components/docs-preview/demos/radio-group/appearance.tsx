"use client";

import { Label } from "@cutecode/ui/components/label";
import { Radio, RadioGroup } from "@cutecode/ui/components/radio-group";
import { MonitorIcon } from "@solar-icons/react/linear/monitor";
import { MoonIcon } from "@solar-icons/react/linear/moon";
import { SunIcon } from "@solar-icons/react/linear/sun";
import { useId, useState } from "react";

import { radioGroupAppearanceStyles } from "./appearance.style";

enum Appearance {
  Light = "light",
  Dark = "dark",
  System = "system",
}

const appearances = [
  { value: Appearance.Light, name: "Light", Icon: SunIcon },
  { value: Appearance.Dark, name: "Dark", Icon: MoonIcon },
  { value: Appearance.System, name: "Match system", Icon: MonitorIcon },
];

const styles = radioGroupAppearanceStyles();

export function RadioGroupAppearance() {
  const headingId = useId();
  const [appearance, setAppearance] = useState(Appearance.System);

  function selectAppearance(value: unknown) {
    const match = appearances.find((item) => item.value === value);
    if (match) {
      setAppearance(match.value);
    }
  }

  return (
    <div className={styles.root()}>
      <p className={styles.heading()} id={headingId}>
        Appearance
      </p>
      <RadioGroup
        aria-labelledby={headingId}
        className={styles.strip()}
        onValueChange={selectAppearance}
        value={appearance}
      >
        {appearances.map((item) => (
          <Label className={styles.tile()} key={item.value}>
            <span className={styles.tileTop()}>
              <item.Icon aria-hidden="true" className={styles.icon()} />
              <Radio value={item.value} />
            </span>
            <span className={styles.name()}>{item.name}</span>
          </Label>
        ))}
      </RadioGroup>
    </div>
  );
}
