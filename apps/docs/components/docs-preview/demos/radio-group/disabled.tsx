import { Label } from "@cutecode/ui/components/label";
import { Radio, RadioGroup } from "@cutecode/ui/components/radio-group";

export function RadioGroupDisabled() {
  return (
    <RadioGroup defaultValue="monthly">
      <Label>
        <Radio value="monthly" />
        Monthly
      </Label>
      <Label>
        <Radio disabled value="yearly" />
        Yearly
      </Label>
    </RadioGroup>
  );
}
