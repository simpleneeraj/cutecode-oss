import { Checkbox } from "@cutecode/ui/components/checkbox";
import { CheckboxGroup } from "@cutecode/ui/components/checkbox-group";

export function CheckboxGroupUsage() {
  return (
    <CheckboxGroup aria-label="Toppings" defaultValue={["cheese"]}>
      <Checkbox aria-label="Cheese" value="cheese" />
      <Checkbox aria-label="Olives" value="olives" />
    </CheckboxGroup>
  );
}
