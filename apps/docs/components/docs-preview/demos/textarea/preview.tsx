import { Field, FieldDescription, FieldLabel } from "@cutecode/ui/components/field";
import { Textarea } from "@cutecode/ui/components/textarea";

export function TextareaPreview() {
  return (
    <Field name="note">
      <FieldLabel>Note</FieldLabel>
      <Textarea placeholder="Write a note" />
      <FieldDescription>It grows as you type.</FieldDescription>
    </Field>
  );
}
