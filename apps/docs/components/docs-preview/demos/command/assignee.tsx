"use client";

import { Avatar, AvatarFallback } from "@cutecode/ui/components/avatar";
import {
  Command,
  CommandEmpty,
  CommandFooter,
  CommandInput,
  CommandItem,
  CommandList,
  CommandPanel,
} from "@cutecode/ui/components/command";
import { CheckCircleIcon } from "@solar-icons/react/linear/check-circle";
import { Fragment, useState } from "react";

import { commandAssigneeStyles } from "./assignee.style";

const styles = commandAssigneeStyles();

type Teammate = { value: string; label: string; initials: string; role: string };

type QueryChange = { reason: string };

const teammates: Teammate[] = [
  { value: "priya", label: "Priya Shah", initials: "PS", role: "Design" },
  { value: "jordan", label: "Jordan Kim", initials: "JK", role: "Engineering" },
  { value: "amara", label: "Amara Okafor", initials: "AO", role: "Engineering" },
  { value: "lucas", label: "Lucas Moreau", initials: "LM", role: "Support" },
  { value: "mei", label: "Mei Tanaka", initials: "MT", role: "Product" },
  { value: "sofia", label: "Sofia Alvarez-Whitfield", initials: "SA", role: "Marketing" },
];

function TeammateRow({ teammate, isAssigned }: { teammate: Teammate; isAssigned: boolean }) {
  return (
    <Fragment>
      <Avatar aria-hidden="true" className={styles.avatar()}>
        <AvatarFallback>{teammate.initials}</AvatarFallback>
      </Avatar>
      <span className={styles.name()}>{teammate.label}</span>
      <span className={styles.role()}>{teammate.role}</span>
      {isAssigned && <CheckCircleIcon aria-hidden="true" className={styles.check()} />}
    </Fragment>
  );
}

export function CommandAssignee() {
  const [query, setQuery] = useState("");
  const [assigneeId, setAssigneeId] = useState("jordan");
  const assignee = teammates.find((teammate) => teammate.value === assigneeId);

  function changeQuery(value: string, details: QueryChange) {
    const isItemPress = details.reason === "item-press";
    if (isItemPress) {
      return;
    }
    setQuery(value);
  }

  function assign(teammate: Teammate) {
    setAssigneeId(teammate.value);
    setQuery("");
  }

  return (
    <div className={styles.frame()}>
      <Command items={teammates} onValueChange={changeQuery} value={query}>
        <CommandInput aria-label="Assign to" placeholder="Assign to…" />
        <CommandPanel>
          <CommandEmpty>No teammates match.</CommandEmpty>
          <CommandList>
            {(teammate: Teammate) => (
              <CommandItem key={teammate.value} onClick={() => assign(teammate)} value={teammate}>
                <TeammateRow isAssigned={teammate.value === assigneeId} teammate={teammate} />
              </CommandItem>
            )}
          </CommandList>
        </CommandPanel>
        <CommandFooter>
          <span className={styles.summary()}>Assigned to {assignee?.label}</span>
        </CommandFooter>
      </Command>
    </div>
  );
}
