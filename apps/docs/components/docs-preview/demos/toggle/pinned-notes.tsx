"use client";

import { Toggle } from "@cutecode/ui/components/toggle";
import { PinIcon } from "@solar-icons/react/linear/pin";
import { useState } from "react";

import { togglePinnedNotesStyles } from "./pinned-notes.style";

const notes = [
  { id: "launch-checklist", title: "Launch checklist", detail: "Ship the pricing page on Friday" },
  { id: "standup", title: "Standup notes", detail: "Ana is out Thursday, Leo covers support" },
  { id: "groceries", title: "Groceries", detail: "Oat milk, lemons, coffee beans" },
  { id: "book-list", title: "Books to read", detail: "The Design of Everyday Things" },
];

const styles = togglePinnedNotesStyles();

export function TogglePinnedNotes() {
  const [pinnedIds, setPinnedIds] = useState(["standup"]);
  const sortedNotes = [...notes].sort(
    (first, second) => Number(pinnedIds.includes(second.id)) - Number(pinnedIds.includes(first.id)),
  );

  function setPinned(id: string, isPinned: boolean) {
    setPinnedIds((current) => (isPinned ? [...current, id] : current.filter((pinnedId) => pinnedId !== id)));
  }

  return (
    <ul className={styles.list()}>
      {sortedNotes.map((note) => (
        <li className={styles.row()} key={note.id}>
          <div className={styles.text()}>
            <span className={styles.title()}>{note.title}</span>
            <span className={styles.detail()}>{note.detail}</span>
          </div>
          <Toggle
            aria-label={`Pin ${note.title}`}
            onPressedChange={(isPinned) => setPinned(note.id, isPinned)}
            pressed={pinnedIds.includes(note.id)}
            size="sm"
          >
            <PinIcon aria-hidden="true" />
          </Toggle>
        </li>
      ))}
    </ul>
  );
}
