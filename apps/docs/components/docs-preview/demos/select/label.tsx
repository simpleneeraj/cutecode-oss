import { Select, SelectItem, SelectLabel, SelectPopup, SelectTrigger, SelectValue } from "@cutecode/ui/components/select";
import { selectLabelStyles } from "./label.style";

const styles = selectLabelStyles();

const fruits = [
  { label: "Apple", value: "apple" },
  { label: "Banana", value: "banana" },
  { label: "Cherry", value: "cherry" },
];

export function SelectLabelExample() {
  return (
    <div className={styles.root()}>
      <Select defaultValue="apple" items={fruits}>
        <SelectLabel>Fruit</SelectLabel>
        <SelectTrigger>
          <SelectValue />
        </SelectTrigger>
        <SelectPopup>
          {fruits.map((fruit) => (
            <SelectItem key={fruit.value} value={fruit.value}>
              {fruit.label}
            </SelectItem>
          ))}
        </SelectPopup>
      </Select>
    </div>
  );
}
