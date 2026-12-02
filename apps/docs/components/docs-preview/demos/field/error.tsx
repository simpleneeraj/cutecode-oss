import { Field, FieldError, FieldLabel } from "@cutecode/ui/components/field";
import { Input } from "@cutecode/ui/components/input";

export function FieldErrorExample() {
  return (
    <Field invalid>
      <FieldLabel>Email</FieldLabel>
      <Input defaultValue="ada" type="email" />
      <FieldError match>Enter a valid email address.</FieldError>
    </Field>
  );
}
