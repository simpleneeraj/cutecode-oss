"use client";

import {
  Command,
  CommandFooter,
  CommandInput,
  CommandItem,
  CommandList,
  CommandPanel,
} from "@cutecode/ui/components/command";
import { AddCircleIcon } from "@solar-icons/react/linear/add-circle";
import { CheckCircleIcon } from "@solar-icons/react/linear/check-circle";
import { TagIcon } from "@solar-icons/react/linear/tag";
import { Fragment, useState } from "react";

import { commandCreateLabelStyles } from "./create-label.style";

const styles = commandCreateLabelStyles();

enum OptionKind {
  Label = "label",
  Create = "create",
}

type LabelOption = { kind: OptionKind; value: string; label: string };

type QueryChange = { reason: string };

const startingLabels = ["Bug", "Billing", "Design", "Docs", "Mobile", "Needs review"];

function toOption(name: string): LabelOption {
  return { kind: OptionKind.Label, value: name, label: name };
}

function matchOptions(labels: string[], query: string): LabelOption[] {
  const name = query.trim();
  const search = name.toLowerCase();
  const matches = labels.filter((label) => label.toLowerCase().includes(search)).map(toOption);
  const exists = labels.some((label) => label.toLowerCase() === search);
  const canCreate = name.length > 0 && !exists;
  if (!canCreate) {
    return matches;
  }
  return [...matches, { kind: OptionKind.Create, value: name, label: `Create “${name}”` }];
}

function OptionRow({ option, isApplied }: { option: LabelOption; isApplied: boolean }) {
  const isCreate = option.kind === OptionKind.Create;
  if (isCreate) {
    return (
      <Fragment>
        <AddCircleIcon aria-hidden="true" className={styles.icon()} />
        <span className={styles.name()}>{option.label}</span>
      </Fragment>
    );
  }
  return (
    <Fragment>
      <TagIcon aria-hidden="true" className={styles.icon()} />
      <span className={styles.name()}>{option.label}</span>
      {isApplied && <CheckCircleIcon aria-hidden="true" className={styles.check()} />}
    </Fragment>
  );
}

export function CommandCreateLabel() {
  const [query, setQuery] = useState("");
  const [labels, setLabels] = useState(startingLabels);
  const [applied, setApplied] = useState(["Bug"]);

  function changeQuery(value: string, details: QueryChange) {
    const isItemPress = details.reason === "item-press";
    if (isItemPress) {
      return;
    }
    setQuery(value);
  }

  function choose(option: LabelOption) {
    const isCreate = option.kind === OptionKind.Create;
    if (isCreate) {
      setLabels([...labels, option.value]);
    }
    const isApplied = applied.includes(option.value);
    setApplied(isApplied ? applied.filter((label) => label !== option.value) : [...applied, option.value]);
    setQuery("");
  }

  return (
    <div className={styles.frame()}>
      <Command filteredItems={matchOptions(labels, query)} onValueChange={changeQuery} value={query}>
        <CommandInput aria-label="Add labels" placeholder="Add labels…" />
        <CommandPanel>
          <CommandList>
            {(option: LabelOption) => (
              <CommandItem key={`${option.kind}-${option.value}`} onClick={() => choose(option)} value={option}>
                <OptionRow isApplied={applied.includes(option.value)} option={option} />
              </CommandItem>
            )}
          </CommandList>
        </CommandPanel>
        <CommandFooter>
          <span className={styles.summary()}>
            {applied.length === 1 ? "1 label on this issue" : `${applied.length} labels on this issue`}
          </span>
        </CommandFooter>
      </Command>
    </div>
  );
}
