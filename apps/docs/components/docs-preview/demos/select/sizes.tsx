import { Select, SelectItem, SelectPopup, SelectTrigger, SelectValue } from "@cutecode/ui/components/select";
import { Fragment } from "react";

const fruits = [{ label: "Apple", value: "apple" }];

export function SelectSizes() {
  return (
    <Fragment>
      <Select defaultValue="apple" items={fruits}>
        <SelectTrigger size="sm">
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
        </SelectPopup>
      </Select>
      <Select defaultValue="apple" items={fruits}>
        <SelectTrigger size="lg">
          <SelectValue />
        </SelectTrigger>
        <SelectPopup>
          <SelectItem value="apple">Apple</SelectItem>
        </SelectPopup>
      </Select>
    </Fragment>
  );
}
