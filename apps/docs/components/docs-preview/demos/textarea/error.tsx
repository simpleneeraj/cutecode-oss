import { Field, FieldError, FieldLabel } from "@cutecode/ui/components/field";
import { Textarea } from "@cutecode/ui/components/textarea";

export function TextareaError() {
  return (
    <Field invalid name="note">
      <FieldLabel>Note</FieldLabel>
      <Textarea />
      <FieldError match>Write at least one line.</FieldError>
    </Field>
  );
}
