import { Field, FieldError, FieldLabel } from "@cutecode/ui/components/field";
import { Select, SelectItem, SelectPopup, SelectTrigger, SelectValue } from "@cutecode/ui/components/select";

const plans = [
  { label: "Pick a plan", value: null },
  { label: "Free", value: "free" },
  { label: "Pro", value: "pro" },
];

export function SelectInvalid() {
  return (
    <Field invalid>
      <FieldLabel>Plan</FieldLabel>
      <Select items={plans}>
        <SelectTrigger>
          <SelectValue />
        </SelectTrigger>
        <SelectPopup>
          {plans.map((plan) => (
            <SelectItem key={plan.label} value={plan.value}>
              {plan.label}
            </SelectItem>
          ))}
        </SelectPopup>
      </Select>
      <FieldError match>Pick a plan to continue.</FieldError>
    </Field>
  );
}
