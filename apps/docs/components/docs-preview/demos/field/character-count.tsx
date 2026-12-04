"use client";

import { Field, FieldDescription, FieldLabel } from "@cutecode/ui/components/field";
import { Textarea } from "@cutecode/ui/components/textarea";
import { useState } from "react";

import { fieldCharacterCountStyles } from "./character-count.style";

const bioLimit = 160;
const startingBio = "Designer at a small studio in Lisbon. I write about type, color and slow software.";

export function FieldCharacterCount() {
  const [bio, setBio] = useState(startingBio);
  const styles = fieldCharacterCountStyles({ isFull: bio.length >= bioLimit });

  return (
    <Field className={styles.field()} name="bio">
      <FieldLabel>Bio</FieldLabel>
      <Textarea maxLength={bioLimit} onChange={(event) => setBio(event.target.value)} value={bio} />
      <div className={styles.footer()}>
        <FieldDescription>Shows on your public profile. Up to {bioLimit} characters.</FieldDescription>
        <span aria-hidden="true" className={styles.count()}>
          {bio.length}/{bioLimit}
        </span>
      </div>
    </Field>
  );
}
