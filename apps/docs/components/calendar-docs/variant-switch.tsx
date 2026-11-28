"use client";

import { ToggleGroup, ToggleGroupItem } from "@cutecode/ui/components/toggle-group";

import type { ExampleVariant } from "./example-variants";
import { calendarDocsStyles } from "./style";

type VariantSwitchProps = {
  variants: ExampleVariant[];
  value: string;
  onValueChange: (variant: string) => void;
};

const styles = calendarDocsStyles();

export function VariantSwitch({ variants, value, onValueChange }: VariantSwitchProps) {
  function choose(values: unknown[]) {
    const [next] = values;
    const choice = variants.find((candidate) => candidate.value === next);
    if (choice === undefined) {
      return;
    }
    onValueChange(choice.value);
  }

  return (
    <div className={styles.variantStrip()}>
      <ToggleGroup aria-label="Example variant" onValueChange={choose} value={[value]}>
        {variants.map((variant) => (
          <ToggleGroupItem key={variant.value} value={variant.value}>
            {variant.label}
          </ToggleGroupItem>
        ))}
      </ToggleGroup>
    </div>
  );
}
