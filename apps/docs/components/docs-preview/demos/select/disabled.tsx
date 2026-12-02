import { Select, SelectItem, SelectPopup, SelectTrigger, SelectValue } from "@cutecode/ui/components/select";
import { Fragment } from "react";

const fruits = [
  { label: "Apple", value: "apple" },
  { label: "Banana", value: "banana" },
];

export function SelectDisabled() {
  return (
    <Fragment>
      <Select defaultValue="apple" disabled items={fruits}>
        <SelectTrigger>
          <SelectValue />
        </SelectTrigger>
        <SelectPopup>
          <SelectItem value="apple">Apple</SelectItem>
        </SelectPopup>
      </Select>
      <Select defaultValue="apple" items={fruits}>
        <SelectTrigger>
          <SelectValue />
        </SelectTrigger>
        <SelectPopup>
          <SelectItem value="apple">Apple</SelectItem>
          <SelectItem disabled value="banana">
            Banana
          </SelectItem>
        </SelectPopup>
      </Select>
    </Fragment>
  );
}
