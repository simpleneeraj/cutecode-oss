import { Select, SelectItem, SelectPopup, SelectTrigger, SelectValue } from "@cutecode/ui/components/select";

const fruits = [{ label: "Apple", value: "apple" }];

export function SelectThumbnail() {
  return (
    <Select defaultValue="apple" items={fruits}>
      <SelectTrigger>
        <SelectValue />
      </SelectTrigger>
      <SelectPopup>
        <SelectItem value="apple">Apple</SelectItem>
      </SelectPopup>
    </Select>
  );
}
