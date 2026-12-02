import { Checkbox } from "@cutecode/ui/components/checkbox";
import { Label } from "@cutecode/ui/components/label";

export function CheckboxError() {
  return (
    <Label>
      <Checkbox aria-invalid />
      I accept the terms
    </Label>
  );
}
