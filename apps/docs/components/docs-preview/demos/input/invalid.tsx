import { Input } from "@cutecode/ui/components/input";

export function InputInvalid() {
  return <Input aria-invalid="true" aria-label="Email" defaultValue="not-an-email" type="email" />;
}
