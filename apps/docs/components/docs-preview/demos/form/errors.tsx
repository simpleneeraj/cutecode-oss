import { Button } from "@cutecode/ui/components/button";
import { Field, FieldError, FieldLabel } from "@cutecode/ui/components/field";
import { Form } from "@cutecode/ui/components/form";
import { Input } from "@cutecode/ui/components/input";

const serverErrors = { email: "That email is already subscribed." };

export function FormErrors() {
  return (
    <Form errors={serverErrors}>
      <Field name="email">
        <FieldLabel>Email</FieldLabel>
        <Input defaultValue="you@example.com" type="email" />
        <FieldError />
      </Field>
      <Button type="submit">Subscribe</Button>
    </Form>
  );
}
