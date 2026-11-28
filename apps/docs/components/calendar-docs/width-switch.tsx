"use client";

import { ToggleGroup, ToggleGroupItem } from "@cutecode/ui/components/toggle-group";

import { FrameWidth } from "./example-id";
import { calendarDocsStyles } from "./style";

type WidthSwitchProps = {
  value: FrameWidth;
  onValueChange: (width: FrameWidth) => void;
};

const widthChoices = [
  { width: FrameWidth.Phone, label: "Phone" },
  { width: FrameWidth.Tablet, label: "Tablet" },
  { width: FrameWidth.Desktop, label: "Desktop" },
];

const styles = calendarDocsStyles();

export function WidthSwitch({ value, onValueChange }: WidthSwitchProps) {
  function choose(values: unknown[]) {
    const [next] = values;
    const choice = widthChoices.find((candidate) => candidate.width === next);
    if (choice === undefined) {
      return;
    }
    onValueChange(choice.width);
  }

  return (
    <div className={styles.strip()}>
      <ToggleGroup aria-label="Preview width" onValueChange={choose} value={[value]}>
        {widthChoices.map((choice) => (
          <ToggleGroupItem key={choice.width} value={choice.width}>
            {choice.label}
          </ToggleGroupItem>
        ))}
      </ToggleGroup>
    </div>
  );
}
