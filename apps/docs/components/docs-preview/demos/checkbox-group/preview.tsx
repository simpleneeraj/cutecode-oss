import { Checkbox } from "@cutecode/ui/components/checkbox";
import { CheckboxGroup } from "@cutecode/ui/components/checkbox-group";
import { Label } from "@cutecode/ui/components/label";

export function CheckboxGroupPreview() {
  return (
    <CheckboxGroup aria-label="Toppings" defaultValue={["cheese"]}>
      <Label>
        <Checkbox value="cheese" />
        Cheese
      </Label>
      <Label>
        <Checkbox value="olives" />
        Olives
      </Label>
      <Label>
        <Checkbox value="basil" />
        Basil
      </Label>
    </CheckboxGroup>
  );
}
