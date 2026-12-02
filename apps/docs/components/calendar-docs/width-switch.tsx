"use client";

import { ToggleGroup, ToggleGroupItem } from "@cutecode/ui/components/toggle-group";
import { MonitorIcon } from "@solar-icons/react/linear/monitor";
import { SmartphoneIcon } from "@solar-icons/react/linear/smartphone";
import { TabletIcon } from "@solar-icons/react/linear/tablet";

import { FrameWidth } from "./example-id";
import { calendarDocsStyles } from "./style";

type WidthSwitchProps = {
  value: FrameWidth;
  onValueChange: (width: FrameWidth) => void;
};

const widthChoices = [
  { width: FrameWidth.Phone, label: "Phone", icon: SmartphoneIcon },
  { width: FrameWidth.Tablet, label: "Tablet", icon: TabletIcon },
  { width: FrameWidth.Desktop, label: "Desktop", icon: MonitorIcon },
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
          <ToggleGroupItem key={choice.width} aria-label={choice.label} title={choice.label} value={choice.width}>
            <choice.icon aria-hidden="true" className={styles.widthIcon()} />
          </ToggleGroupItem>
        ))}
      </ToggleGroup>
    </div>
  );
}
