"use client";

import {
  Combobox,
  ComboboxChip,
  ComboboxChips,
  ComboboxChipsInput,
  ComboboxItem,
  ComboboxList,
  ComboboxPopup,
  ComboboxValue,
} from "@cutecode/ui/components/combobox";
import { AddCircleIcon } from "@solar-icons/react/linear/add-circle";
import { TagIcon } from "@solar-icons/react/linear/tag";
import { useState } from "react";
import { comboboxCreateTagStyles } from "./create-tag.style";

const styles = comboboxCreateTagStyles();

type Tag = {
  value: string;
  label: string;
  isNew?: boolean;
};

const bugTag: Tag = { value: "bug", label: "Bug" };

const startingTags: Tag[] = [
  bugTag,
  { value: "feature", label: "Feature" },
  { value: "docs", label: "Docs" },
  { value: "design", label: "Design" },
  { value: "performance", label: "Performance" },
];

function toValue(label: string) {
  return label.toLowerCase().replace(/\s+/g, "-");
}

function hasTag(tags: Tag[], label: string) {
  const value = toValue(label);
  return tags.some((tag) => tag.value === value);
}

function withCreateOption(tags: Tag[], query: string) {
  const label = query.trim();
  const isMissing = label.length > 0 && !hasTag(tags, label);
  if (!isMissing) {
    return tags;
  }
  return [...tags, { value: toValue(label), label, isNew: true }];
}

function TagOption({ tag }: { tag: Tag }) {
  if (!tag.isNew) {
    return tag.label;
  }
  return (
    <span className={styles.create()}>
      <AddCircleIcon aria-hidden="true" />
      <span className={styles.createText()}>Create “{tag.label}”</span>
    </span>
  );
}

export function ComboboxCreateTag() {
  const [tags, setTags] = useState(startingTags);
  const [selected, setSelected] = useState<Tag[]>([bugTag]);
  const [query, setQuery] = useState("");

  function selectTags(next: Tag[]) {
    const saved = next.map((tag) => ({ value: tag.value, label: tag.label }));
    const created = saved.filter((tag) => !hasTag(tags, tag.label));
    setTags([...tags, ...created]);
    setSelected(saved);
    setQuery("");
  }

  return (
    <div className={styles.root()}>
      <Combobox
        inputValue={query}
        isItemEqualToValue={(item: Tag, value: Tag) => item.value === value.value}
        items={withCreateOption(tags, query)}
        multiple
        onInputValueChange={setQuery}
        onValueChange={selectTags}
        value={selected}
      >
        <ComboboxChips startAddon={<TagIcon aria-hidden="true" />}>
          <ComboboxValue>
            {(value: Tag[]) => value.map((tag) => <ComboboxChip key={tag.value}>{tag.label}</ComboboxChip>)}
          </ComboboxValue>
          <ComboboxChipsInput aria-label="Tags" placeholder="Billing" />
        </ComboboxChips>
        <ComboboxPopup>
          <ComboboxList>
            {(tag: Tag) => (
              <ComboboxItem key={tag.value} value={tag}>
                <TagOption tag={tag} />
              </ComboboxItem>
            )}
          </ComboboxList>
        </ComboboxPopup>
      </Combobox>
    </div>
  );
}
