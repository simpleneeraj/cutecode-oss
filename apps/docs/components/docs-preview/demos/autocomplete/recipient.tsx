"use client";

import {
  Autocomplete,
  AutocompleteEmpty,
  AutocompleteInput,
  AutocompleteItem,
  AutocompleteList,
  AutocompletePopup,
  useAutocompleteFilter,
} from "@cutecode/ui/components/autocomplete";
import { Avatar, AvatarFallback } from "@cutecode/ui/components/avatar";
import { Field, FieldLabel } from "@cutecode/ui/components/field";
import { LetterIcon } from "@solar-icons/react/linear/letter";
import { autocompleteRecipientStyles } from "./recipient.style";

const styles = autocompleteRecipientStyles();

type Contact = {
  email: string;
  name: string;
  initials: string;
};

const contacts: Contact[] = [
  { email: "ana.moreno@northwind.io", name: "Ana Moreno", initials: "AM" },
  { email: "david.kim@northwind.io", name: "David Kim", initials: "DK" },
  { email: "priya.shah@fieldnote.app", name: "Priya Shah", initials: "PS" },
  { email: "tunde.okafor@harborbank.com", name: "Tunde Okafor", initials: "TO" },
  { email: "mei.lin@bloommarket.co", name: "Mei Lin", initials: "ML" },
];

function contactToText(contact: Contact) {
  return `${contact.name} ${contact.email}`;
}

function contactToEmail(contact: Contact) {
  return contact.email;
}

function ContactRow({ contact }: { contact: Contact }) {
  return (
    <span className={styles.person()}>
      <Avatar className={styles.avatar()}>
        <AvatarFallback>{contact.initials}</AvatarFallback>
      </Avatar>
      <span className={styles.details()}>
        <span className={styles.name()}>{contact.name}</span>
        <span className={styles.email()}>{contact.email}</span>
      </span>
    </span>
  );
}

export function AutocompleteRecipient() {
  const { contains } = useAutocompleteFilter({ sensitivity: "base" });

  function matchesContact(contact: Contact, query: string) {
    return contains(contact, query, contactToText);
  }

  return (
    <div className={styles.root()}>
      <Field className={styles.field()}>
        <FieldLabel>To</FieldLabel>
        <Autocomplete
          autoHighlight
          filter={matchesContact}
          itemToStringValue={contactToEmail}
          items={contacts}
        >
          <AutocompleteInput
            placeholder="Name or email"
            startAddon={<LetterIcon aria-hidden="true" />}
            inputMode="email"
          />
          <AutocompletePopup>
            <AutocompleteEmpty>No contact matches. Type the full email address.</AutocompleteEmpty>
            <AutocompleteList>
              {(contact: Contact) => (
                <AutocompleteItem key={contact.email} value={contact}>
                  <ContactRow contact={contact} />
                </AutocompleteItem>
              )}
            </AutocompleteList>
          </AutocompletePopup>
        </Autocomplete>
      </Field>
    </div>
  );
}
