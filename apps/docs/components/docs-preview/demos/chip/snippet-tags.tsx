"use client";

import { Button } from "@cutecode/ui/components/button";
import { Card, CardDescription, CardFooter, CardHeader, CardPanel, CardTitle } from "@cutecode/ui/components/card";
import { Field, FieldDescription, FieldError, FieldLabel } from "@cutecode/ui/components/field";
import { Input } from "@cutecode/ui/components/input";
import { Chip } from "@cutecode/ui/tactile/chip";
import { Tone } from "@cutecode/ui/tactile/tone";
import { HashtagIcon } from "@solar-icons/react/linear/hashtag";
import { type FormEvent, useState } from "react";

import { chipSnippetTagsStyles } from "./snippet-tags.style";

enum TagCheck {
  Empty = "empty",
  Characters = "characters",
  Duplicate = "duplicate",
  Full = "full",
  Ready = "ready",
}

const tagLimits = { count: 5, length: 24, pattern: /^[a-z0-9-]+$/ };

const tagErrors: Partial<Record<TagCheck, string>> = {
  [TagCheck.Characters]: "Use only letters, numbers and dashes.",
  [TagCheck.Duplicate]: "This snippet already has that tag.",
  [TagCheck.Full]: "A snippet holds up to 5 tags. Clear some to add more.",
};

const styles = chipSnippetTagsStyles();

function checkTag(tag: string, tags: string[]) {
  if (tags.length >= tagLimits.count) {
    return TagCheck.Full;
  }
  if (tag === "") {
    return TagCheck.Empty;
  }
  if (!tagLimits.pattern.test(tag)) {
    return TagCheck.Characters;
  }
  if (tags.includes(tag)) {
    return TagCheck.Duplicate;
  }
  return TagCheck.Ready;
}

function TagList({ tags }: { tags: string[] }) {
  if (tags.length === 0) {
    return <p className={styles.empty()}>No tags yet. Add one so people can find this snippet.</p>;
  }

  return (
    <div className={styles.chips()}>
      {tags.map((tag) => (
        <Chip icon={HashtagIcon} key={tag} tone={Tone.Gray}>
          {tag}
        </Chip>
      ))}
    </div>
  );
}

export function ChipSnippetTags() {
  const [tags, setTags] = useState(["react", "hooks"]);
  const [draft, setDraft] = useState("");
  const tag = draft.trim().toLowerCase();
  const check = checkTag(tag, tags);
  const error = tagErrors[check];

  function addTag(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (check !== TagCheck.Ready) {
      return;
    }
    setTags([...tags, tag]);
    setDraft("");
  }

  return (
    <Card className={styles.card()} render={<form onSubmit={addTag} />}>
      <CardHeader>
        <CardTitle>Tags</CardTitle>
        <CardDescription>Tags help people find this snippet in search.</CardDescription>
      </CardHeader>
      <CardPanel className={styles.panel()}>
        <Field className={styles.field()} invalid={error !== undefined} name="tag">
          <FieldLabel>New tag</FieldLabel>
          <div className={styles.entry()}>
            <Input
              maxLength={tagLimits.length}
              onValueChange={(value) => setDraft(value)}
              placeholder="forms"
              type="text"
              value={draft}
            />
            <Button disabled={check !== TagCheck.Ready} type="submit" variant="gray">
              Add
            </Button>
          </div>
          {error ? (
            <FieldError match>{error}</FieldError>
          ) : (
            <FieldDescription>Up to 24 letters, numbers or dashes.</FieldDescription>
          )}
        </Field>
        <TagList tags={tags} />
      </CardPanel>
      <CardFooter className={styles.footer()}>
        <span className={styles.count()}>
          {tags.length} of {tagLimits.count} tags
        </span>
        <Button disabled={tags.length === 0} onClick={() => setTags([])} size="sm" variant="plain">
          Clear tags
        </Button>
      </CardFooter>
    </Card>
  );
}
