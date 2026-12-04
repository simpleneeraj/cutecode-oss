"use client";

import { Avatar, AvatarFallback } from "@cutecode/ui/components/avatar";
import { Button } from "@cutecode/ui/components/button";
import {
  Dialog,
  DialogClose,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogPanel,
  DialogPopup,
  DialogTitle,
  DialogTrigger,
} from "@cutecode/ui/components/dialog";
import { Field, FieldDescription, FieldError, FieldLabel } from "@cutecode/ui/components/field";
import { Form } from "@cutecode/ui/components/form";
import { Input } from "@cutecode/ui/components/input";
import { Textarea } from "@cutecode/ui/components/textarea";
import { useState, useTransition } from "react";
import { dialogEditProfileStyles } from "./edit-profile.style";

const styles = dialogEditProfileStyles();

const saveDelay = 1200;
const bioLimit = 160;
const usernamePattern = /^[a-z0-9_]{3,20}$/;

type Profile = { bio: string; name: string; username: string };

const firstProfile: Profile = {
  bio: "Product designer at Northwind. I sketch the screens before anyone writes code.",
  name: "Maya Patel",
  username: "mayapatel",
};

function waitForSave() {
  return new Promise<void>((resolve) => setTimeout(resolve, saveDelay));
}

function readInitials(name: string) {
  return name
    .split(" ")
    .map((word) => word.charAt(0))
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

function checkName(value: unknown) {
  const hasName = typeof value === "string" && value.trim().length > 0;
  if (hasName) {
    return null;
  }
  return "Enter the name people see on your posts.";
}

function checkUsername(value: unknown) {
  const isValid = typeof value === "string" && usernamePattern.test(value);
  if (isValid) {
    return null;
  }
  return "Use 3 to 20 lowercase letters, numbers or underscores.";
}

function ProfileSummary({ profile }: { profile: Profile }) {
  return (
    <div className={styles.person()}>
      <span className={styles.name()}>{profile.name}</span>
      <span className={styles.username()}>@{profile.username}</span>
    </div>
  );
}

export function DialogEditProfile() {
  const [isOpen, setIsOpen] = useState(false);
  const [profile, setProfile] = useState(firstProfile);
  const [draft, setDraft] = useState(firstProfile);
  const [isSaving, startSaving] = useTransition();

  function changeOpen(nextOpen: boolean) {
    if (isSaving) {
      return;
    }
    if (nextOpen) {
      setDraft(profile);
    }
    setIsOpen(nextOpen);
  }

  function saveProfile() {
    startSaving(async () => {
      await waitForSave();
      setProfile(draft);
      setIsOpen(false);
    });
  }

  return (
    <div className={styles.root()}>
      <Avatar className={styles.avatar()}>
        <AvatarFallback>{readInitials(profile.name)}</AvatarFallback>
      </Avatar>
      <ProfileSummary profile={profile} />
      <Dialog onOpenChange={changeOpen} open={isOpen}>
        <DialogTrigger render={<Button variant="outline" />}>Edit profile</DialogTrigger>
        <DialogPopup>
          <DialogHeader>
            <DialogTitle>Edit profile</DialogTitle>
            <DialogDescription>People see this on your posts and comments.</DialogDescription>
          </DialogHeader>
          <Form className={styles.form()} onFormSubmit={saveProfile}>
            <DialogPanel className={styles.panel()}>
              <Field className={styles.field()} name="name" validate={checkName} validationMode="onChange">
                <FieldLabel>Name</FieldLabel>
                <Input
                  autoComplete="name"
                  disabled={isSaving}
                  onValueChange={(name) => setDraft({ ...draft, name })}
                  value={draft.name}
                />
                <FieldError />
              </Field>
              <Field className={styles.field()} name="username" validate={checkUsername} validationMode="onChange">
                <FieldLabel>Username</FieldLabel>
                <Input
                  autoComplete="username"
                  disabled={isSaving}
                  onValueChange={(username) => setDraft({ ...draft, username })}
                  value={draft.username}
                />
                <FieldDescription>Your page lives at northwind.studio/@{draft.username}.</FieldDescription>
                <FieldError />
              </Field>
              <Field className={styles.field()} name="bio">
                <FieldLabel>Bio</FieldLabel>
                <Textarea
                  disabled={isSaving}
                  maxLength={bioLimit}
                  onChange={(event) => setDraft({ ...draft, bio: event.target.value })}
                  value={draft.bio}
                />
                <FieldDescription>{bioLimit - draft.bio.length} characters left.</FieldDescription>
              </Field>
            </DialogPanel>
            <DialogFooter>
              <DialogClose disabled={isSaving} render={<Button variant="gray" />}>
                Cancel
              </DialogClose>
              <Button loading={isSaving} type="submit">
                Save changes
              </Button>
            </DialogFooter>
          </Form>
        </DialogPopup>
      </Dialog>
    </div>
  );
}
