"use client";

import { Button } from "@cutecode/ui/components/button";
import { Field, FieldDescription, FieldLabel } from "@cutecode/ui/components/field";
import { Form } from "@cutecode/ui/components/form";
import { Input } from "@cutecode/ui/components/input";
import { StickyNote } from "@cutecode/ui/tactile/sticky-note";
import { PinIcon } from "@solar-icons/react/linear/pin";
import { type FormEvent, useState } from "react";

import { stickyNoteAddNoteStyles } from "./add-note.style";

type PinnedNote = {
  id: number;
  text: string;
};

const noteLimits = { characters: 60, notes: 3 };
const styles = stickyNoteAddNoteStyles();

function PinnedNotes({ notes }: { notes: PinnedNote[] }) {
  if (notes.length === 0) {
    return <p className={styles.empty()}>No notes pinned yet.</p>;
  }

  return (
    <div className={styles.board()}>
      {notes.map((note) => (
        <StickyNote key={note.id}>{note.text}</StickyNote>
      ))}
    </div>
  );
}

export function StickyNoteAddNote() {
  const [draft, setDraft] = useState("");
  const [notes, setNotes] = useState<PinnedNote[]>([]);
  const text = draft.trim();

  function pinNote(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!text) {
      return;
    }
    const id = (notes[0]?.id ?? 0) + 1;
    setNotes((current) => [{ id, text }, ...current].slice(0, noteLimits.notes));
    setDraft("");
  }

  return (
    <div className={styles.root()}>
      <Form onSubmit={pinNote}>
        <Field name="note">
          <FieldLabel>Note</FieldLabel>
          <div className={styles.row()}>
            <Input
              className={styles.input()}
              maxLength={noteLimits.characters}
              onChange={(event) => setDraft(event.target.value)}
              placeholder="Order more coffee"
              value={draft}
            />
            <Button disabled={!text} type="submit">
              <PinIcon aria-hidden="true" />
              Pin note
            </Button>
          </div>
          <FieldDescription>
            Up to {noteLimits.characters} characters. The board keeps the last {noteLimits.notes}.
          </FieldDescription>
        </Field>
      </Form>
      <PinnedNotes notes={notes} />
    </div>
  );
}
