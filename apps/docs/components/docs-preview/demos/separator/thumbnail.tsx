import { Card, CardPanel } from "@cutecode/ui/components/card";
import { Separator } from "@cutecode/ui/components/separator";

export function SeparatorThumbnail() {
  return (
    <Card>
      <CardPanel>Account</CardPanel>
      <Separator />
      <CardPanel>Billing</CardPanel>
    </Card>
  );
}
