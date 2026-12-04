import { Label } from "@cutecode/ui/components/label";
import { Switch } from "@cutecode/ui/components/switch";

const settings = [
  {
    id: "label-settings-row-comments",
    name: "New comments",
    description: "Email me when someone replies to my snippet.",
    defaultChecked: true,
  },
  {
    id: "label-settings-row-digest",
    name: "Weekly digest",
    description: "A short summary of views and stars every Monday.",
    defaultChecked: false,
  },
];

export function LabelSettingsRow() {
  return (
    <div className="flex w-full max-w-sm min-w-0 flex-col gap-4">
      {settings.map((setting) => (
        <div className="flex min-w-0 flex-col gap-1" key={setting.id}>
          <Label className="flex w-full justify-between gap-4">
            <span className="min-w-0 truncate">{setting.name}</span>
            <Switch aria-describedby={setting.id} defaultChecked={setting.defaultChecked} />
          </Label>
          <p className="text-density-footnote text-muted-foreground" id={setting.id}>
            {setting.description}
          </p>
        </div>
      ))}
    </div>
  );
}
