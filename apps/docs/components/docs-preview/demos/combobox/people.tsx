"use client";

import { Avatar, AvatarFallback } from "@cutecode/ui/components/avatar";
import {
  Combobox,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
  ComboboxPopup,
} from "@cutecode/ui/components/combobox";
import { UserPlusIcon } from "@solar-icons/react/linear/user-plus";
import { comboboxPeopleStyles } from "./people.style";

const styles = comboboxPeopleStyles();

type Person = {
  value: string;
  label: string;
  initials: string;
  role: string;
};

const people: Person[] = [
  { value: "ana", label: "Ana Moreno", initials: "AM", role: "Product design" },
  { value: "david", label: "David Kim", initials: "DK", role: "Frontend" },
  { value: "priya", label: "Priya Shah", initials: "PS", role: "Engineering lead" },
  { value: "tunde", label: "Tunde Okafor", initials: "TO", role: "Support" },
  { value: "mei", label: "Mei Lin", initials: "ML", role: "Quality and release" },
];

function PersonRow({ person }: { person: Person }) {
  return (
    <span className={styles.person()}>
      <Avatar className={styles.avatar()}>
        <AvatarFallback>{person.initials}</AvatarFallback>
      </Avatar>
      <span className={styles.details()}>
        <span className={styles.name()}>{person.label}</span>
        <span className={styles.role()}>{person.role}</span>
      </span>
    </span>
  );
}

export function ComboboxPeople() {
  return (
    <div className={styles.root()}>
      <Combobox items={people}>
        <ComboboxInput
          aria-label="Assign to"
          placeholder="Priya Shah"
          startAddon={<UserPlusIcon aria-hidden="true" />}
        />
        <ComboboxPopup>
          <ComboboxEmpty>No teammate with that name.</ComboboxEmpty>
          <ComboboxList>
            {(person: Person) => (
              <ComboboxItem key={person.value} value={person}>
                <PersonRow person={person} />
              </ComboboxItem>
            )}
          </ComboboxList>
        </ComboboxPopup>
      </Combobox>
    </div>
  );
}
