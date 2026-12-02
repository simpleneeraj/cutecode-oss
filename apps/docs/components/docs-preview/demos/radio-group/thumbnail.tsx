import { Label } from "@cutecode/ui/components/label";
import { Radio, RadioGroup } from "@cutecode/ui/components/radio-group";

export function RadioGroupThumbnail() {
  return (
    <RadioGroup defaultValue="monthly">
      <Label>
        <Radio value="monthly" />
        Monthly
      </Label>
      <Label>
        <Radio value="yearly" />
        Yearly
      </Label>
    </RadioGroup>
  );
}
