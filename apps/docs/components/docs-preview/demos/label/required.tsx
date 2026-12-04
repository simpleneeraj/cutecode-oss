import { Input } from "@cutecode/ui/components/input";
import { Label } from "@cutecode/ui/components/label";

export function LabelRequired() {
  return (
    <div className="flex w-full max-w-sm min-w-0 flex-col gap-4">
      <div className="flex flex-col gap-2">
        <Label htmlFor="label-required-workspace">
          Workspace name
          <span aria-hidden="true" className="text-destructive-foreground">
            *
          </span>
        </Label>
        <Input id="label-required-workspace" placeholder="Acme design team" required type="text" />
      </div>
      <div className="flex flex-col gap-2">
        <Label htmlFor="label-required-website">
          Website
          <span className="font-normal text-muted-foreground">Optional</span>
        </Label>
        <Input id="label-required-website" placeholder="https://acme.com" type="url" />
      </div>
    </div>
  );
}
