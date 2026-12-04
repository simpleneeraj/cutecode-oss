import { Button } from "@cutecode/ui/components/button";
import { Kbd, KbdGroup } from "@cutecode/ui/components/kbd";
import { Menu, MenuItem, MenuPopup, MenuSeparator, MenuTrigger } from "@cutecode/ui/components/menu";

const editActions = [
  { label: "Undo", keys: ["Cmd", "Z"] },
  { label: "Redo", keys: ["Shift", "Cmd", "Z"] },
];

const clipboardActions = [
  { label: "Cut", keys: ["Cmd", "X"] },
  { label: "Copy", keys: ["Cmd", "C"] },
  { label: "Paste", keys: ["Cmd", "V"] },
];

function ShortcutItem({ label, keys }: { label: string; keys: string[] }) {
  return (
    <MenuItem>
      {label}
      <KbdGroup className="ms-auto ps-4">
        {keys.map((key) => (
          <Kbd key={key}>{key}</Kbd>
        ))}
      </KbdGroup>
    </MenuItem>
  );
}

export function MenuShortcuts() {
  return (
    <Menu>
      <MenuTrigger render={<Button variant="outline" />}>Edit</MenuTrigger>
      <MenuPopup align="start">
        {editActions.map((action) => (
          <ShortcutItem key={action.label} keys={action.keys} label={action.label} />
        ))}
        <MenuSeparator />
        {clipboardActions.map((action) => (
          <ShortcutItem key={action.label} keys={action.keys} label={action.label} />
        ))}
      </MenuPopup>
    </Menu>
  );
}
