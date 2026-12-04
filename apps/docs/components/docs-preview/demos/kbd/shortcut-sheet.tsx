import { Card, CardDescription, CardHeader, CardPanel, CardTitle } from "@cutecode/ui/components/card";
import { Shortcut } from "@cutecode/ui/components/kbd";
import { Separator } from "@cutecode/ui/components/separator";

const shortcutSections = [
  {
    title: "Navigation",
    shortcuts: [
      { label: "Open the command menu", keys: ["Cmd", "K"] },
      { label: "Go to inbox", keys: ["G", "I"] },
      { label: "Close the panel", keys: ["Esc"] },
    ],
  },
  {
    title: "Editing",
    shortcuts: [
      { label: "Save changes", keys: ["Cmd", "S"] },
      { label: "Undo", keys: ["Cmd", "Z"] },
      { label: "Send the reply", keys: ["Cmd", "Enter"] },
    ],
  },
];

export function KbdShortcutSheet() {
  return (
    <Card className="w-full max-w-80">
      <CardHeader>
        <CardTitle>Keyboard shortcuts</CardTitle>
        <CardDescription>Work faster without the mouse.</CardDescription>
      </CardHeader>
      <CardPanel className="flex flex-col gap-4">
        {shortcutSections.map((section, index) => (
          <section aria-label={section.title} className="flex flex-col gap-2" key={section.title}>
            {index > 0 && <Separator />}
            <h3 className="text-caption1 font-medium text-foreground">{section.title}</h3>
            {section.shortcuts.map((shortcut) => (
              <Shortcut key={shortcut.label} keys={shortcut.keys}>
                {shortcut.label}
              </Shortcut>
            ))}
          </section>
        ))}
      </CardPanel>
    </Card>
  );
}
