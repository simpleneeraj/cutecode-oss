import { Input } from "@cutecode/ui/components/input";
import { Label } from "@cutecode/ui/components/label";

export function LabelUsage() {
  return (
    <div>
      <Label htmlFor="label-usage-email">Email</Label>
      <Input id="label-usage-email" type="email" />
    </div>
  );
}
