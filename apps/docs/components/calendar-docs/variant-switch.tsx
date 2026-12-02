"use client";

import { Select, SelectItem, SelectPopup, SelectTrigger, SelectValue } from "@cutecode/ui/components/select";

import type { ExampleVariant } from "./example-variants";
import { calendarDocsStyles } from "./style";

type VariantSwitchProps = {
  variants: ExampleVariant[];
  value: string;
  onValueChange: (variant: string) => void;
};

const styles = calendarDocsStyles();

export function VariantSwitch({ variants, value, onValueChange }: VariantSwitchProps) {
  function choose(next: string | null) {
    const choice = variants.find((candidate) => candidate.value === next);
    if (choice === undefined) {
      return;
    }
    onValueChange(choice.value);
  }

  return (
    <Select<string> items={variants} onValueChange={choose} value={value}>
      <SelectTrigger aria-label="Example" className={styles.variantSelect()} size="sm">
        <SelectValue />
      </SelectTrigger>
      <SelectPopup>
        {variants.map((variant) => (
          <SelectItem key={variant.value} value={variant.value}>
            {variant.label}
          </SelectItem>
        ))}
      </SelectPopup>
    </Select>
  );
}
