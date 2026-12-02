import { Label } from "@cutecode/ui/components/label";
import { Radio, RadioGroup } from "@cutecode/ui/components/radio-group";

export function RadioGroupError() {
  return (
    <RadioGroup defaultValue="monthly">
      <Label>
        <Radio aria-invalid value="monthly" />
        Monthly
      </Label>
      <Label>
        <Radio aria-invalid value="yearly" />
        Yearly
      </Label>
    </RadioGroup>
  );
}
