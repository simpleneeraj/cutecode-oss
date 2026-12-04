"use client";

import { Avatar, AvatarFallback } from "@cutecode/ui/components/avatar";
import { Select, SelectItem, SelectLabel, SelectPopup, SelectTrigger, SelectValue } from "@cutecode/ui/components/select";
import { selectAssigneeStyles } from "./assignee.style";

const styles = selectAssigneeStyles();

type Person = {
  initials: string;
  name: string;
  value: string;
};

const people: Person[] = [
  { initials: "AM", name: "Ana Moreno", value: "ana" },
  { initials: "DK", name: "David Kim", value: "david" },
  { initials: "PS", name: "Priya Shah", value: "priya" },
  { initials: "TO", name: "Tunde Okafor", value: "tunde" },
];

function findPerson(value: string | null) {
  return people.find((person) => person.value === value);
}

function PersonRow({ person }: { person: Person }) {
  return (
    <span className={styles.person()}>
      <Avatar className={styles.avatar()}>
        <AvatarFallback>{person.initials}</AvatarFallback>
      </Avatar>
      <span className={styles.name()}>{person.name}</span>
    </span>
  );
}

function renderAssignee(value: string | null) {
  const person = findPerson(value);
  if (!person) {
    return "Unassigned";
  }
  return <PersonRow person={person} />;
}

export function SelectAssignee() {
  return (
    <div className={styles.root()}>
      <Select<string | null> defaultValue="priya">
        <SelectLabel>Assignee</SelectLabel>
        <SelectTrigger>
          <SelectValue>{renderAssignee}</SelectValue>
        </SelectTrigger>
        <SelectPopup>
          <SelectItem value={null}>Unassigned</SelectItem>
          {people.map((person) => (
            <SelectItem key={person.value} value={person.value}>
              <PersonRow person={person} />
            </SelectItem>
          ))}
        </SelectPopup>
      </Select>
    </div>
  );
}
