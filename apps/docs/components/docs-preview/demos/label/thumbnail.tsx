import { Input } from "@cutecode/ui/components/input";
import { Label } from "@cutecode/ui/components/label";

export function LabelThumbnail() {
  return (
    <div>
      <Label htmlFor="label-thumbnail-name">Name</Label>
      <Input id="label-thumbnail-name" placeholder="Ada Lovelace" />
    </div>
  );
}
