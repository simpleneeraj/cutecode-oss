"use client";

import {
  Combobox,
  ComboboxChipRemove,
  ComboboxChipsInput,
  ComboboxContext,
  ComboboxItem,
  ComboboxList,
  ComboboxPopup,
  ComboboxPrimitive,
  ComboboxValue,
} from "@cutecode/ui/components/combobox";
import { type ReactNode, useContext } from "react";
import { comboboxCustomChipStyles } from "./custom-chip.style";

const tags = ["Design", "Docs", "Bug", "Feature", "Question"];

const styles = comboboxCustomChipStyles();

function TagChips({ children }: { children: ReactNode }) {
  const { setChipsElement } = useContext(ComboboxContext);

  return (
    <ComboboxPrimitive.Chips
      className={styles.chips()}
      ref={setChipsElement}
    >
      {children}
    </ComboboxPrimitive.Chips>
  );
}

export function ComboboxCustomChip() {
  return (
    <Combobox defaultValue={["Design", "Bug"]} items={tags} multiple>
      <TagChips>
        <ComboboxValue>
          {(selected: string[]) =>
            selected.map((tag) => (
              <ComboboxPrimitive.Chip
                className={styles.chip()}
                key={tag}
              >
                #{tag}
                <ComboboxChipRemove aria-label={`Remove ${tag}`} />
              </ComboboxPrimitive.Chip>
            ))
          }
        </ComboboxValue>
        <ComboboxChipsInput aria-label="Tags" placeholder="Add tag" />
      </TagChips>
      <ComboboxPopup>
        <ComboboxList>
          {(tag: string) => (
            <ComboboxItem key={tag} value={tag}>
              {tag}
            </ComboboxItem>
          )}
        </ComboboxList>
      </ComboboxPopup>
    </Combobox>
  );
}
