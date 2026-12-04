"use client";

import { Avatar, AvatarFallback } from "@cutecode/ui/components/avatar";
import { Badge } from "@cutecode/ui/components/badge";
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
import { Field, FieldError, FieldLabel } from "@cutecode/ui/components/field";
import { Form } from "@cutecode/ui/components/form";
import { Group } from "@cutecode/ui/components/group";
import { InputGroup, InputGroupAddon, InputGroupInput } from "@cutecode/ui/components/input-group";
import { Select, SelectItem, SelectPopup, SelectTrigger, SelectValue } from "@cutecode/ui/components/select";
import { LetterIcon } from "@solar-icons/react/linear/letter";
import { TrashBinMinimalisticIcon } from "@solar-icons/react/linear/trash-bin-minimalistic";
import { UserPlusIcon } from "@solar-icons/react/linear/user-plus";
import { useState } from "react";
import { dialogInviteTeammatesStyles } from "./invite-teammates.style";

const styles = dialogInviteTeammatesStyles();

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

enum TeamRole {
  Admin = "admin",
  Editor = "editor",
  Viewer = "viewer",
}

const roles = [
  { label: "Admin", value: TeamRole.Admin },
  { label: "Editor", value: TeamRole.Editor },
  { label: "Viewer", value: TeamRole.Viewer },
];

type Invite = { email: string; role: TeamRole };

const firstInvites: Invite[] = [{ email: "leo.martin@northwind.studio", role: TeamRole.Editor }];

function readRoleLabel(role: TeamRole) {
  return roles.find((item) => item.value === role)?.label ?? role;
}

function readSendLabel(count: number) {
  if (count === 1) {
    return "Send 1 invite";
  }
  return `Send ${count} invites`;
}

function InviteRow({ invite, onRemove }: { invite: Invite; onRemove: () => void }) {
  return (
    <li className={styles.invite()}>
      <Avatar className={styles.avatar()}>
        <AvatarFallback>{invite.email.charAt(0).toUpperCase()}</AvatarFallback>
      </Avatar>
      <span className={styles.email()}>{invite.email}</span>
      <Badge variant="secondary">{readRoleLabel(invite.role)}</Badge>
      <Button aria-label={`Remove ${invite.email}`} onClick={onRemove} size="icon-sm" variant="ghost">
        <TrashBinMinimalisticIcon aria-hidden="true" />
      </Button>
    </li>
  );
}

function InviteList({ invites, onRemove }: { invites: Invite[]; onRemove: (email: string) => void }) {
  if (invites.length === 0) {
    return <p className={styles.empty()}>No one on the list yet. Add an email above.</p>;
  }

  return (
    <ul className={styles.list()}>
      {invites.map((invite) => (
        <InviteRow invite={invite} key={invite.email} onRemove={() => onRemove(invite.email)} />
      ))}
    </ul>
  );
}

export function DialogInviteTeammates() {
  const [invites, setInvites] = useState(firstInvites);
  const [email, setEmail] = useState("");
  const [role, setRole] = useState(TeamRole.Editor);

  function checkEmail(value: unknown) {
    const text = typeof value === "string" ? value.trim() : "";
    const isEmail = emailPattern.test(text);
    if (!isEmail) {
      return "Enter an email like sara@northwind.studio.";
    }
    const isListed = invites.some((invite) => invite.email === text);
    if (isListed) {
      return "This person is already on the list.";
    }
    return null;
  }

  function addInvite() {
    setInvites([...invites, { email: email.trim(), role }]);
    setEmail("");
  }

  function changeRole(next: TeamRole | null) {
    if (next) {
      setRole(next);
    }
  }

  function removeInvite(removed: string) {
    setInvites(invites.filter((invite) => invite.email !== removed));
  }

  function resetAfterClose(isOpen: boolean) {
    if (isOpen) {
      return;
    }
    setInvites(firstInvites);
    setEmail("");
  }

  return (
    <Dialog onOpenChangeComplete={resetAfterClose}>
      <DialogTrigger render={<Button />}>
        <UserPlusIcon aria-hidden="true" />
        Invite teammates
      </DialogTrigger>
      <DialogPopup>
        <DialogHeader>
          <DialogTitle>Invite teammates</DialogTitle>
          <DialogDescription>They get an email with a link to join Northwind Studio.</DialogDescription>
        </DialogHeader>
        <DialogPanel className={styles.panel()}>
          <Form className={styles.form()} onFormSubmit={addInvite}>
            <Field className={styles.field()} name="email" validate={checkEmail}>
              <FieldLabel>Email address</FieldLabel>
              <div className={styles.row()}>
                <Group className={styles.group()}>
                  <InputGroup>
                    <InputGroupInput
                      onValueChange={setEmail}
                      placeholder="sara@northwind.studio"
                      type="email"
                      value={email}
                    />
                    <InputGroupAddon>
                      <LetterIcon aria-hidden="true" />
                    </InputGroupAddon>
                  </InputGroup>
                  <Select items={roles} onValueChange={changeRole} value={role}>
                    <SelectTrigger aria-label="Role" className={styles.role()}>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectPopup>
                      {roles.map((item) => (
                        <SelectItem key={item.value} value={item.value}>
                          {item.label}
                        </SelectItem>
                      ))}
                    </SelectPopup>
                  </Select>
                </Group>
                <Button type="submit" variant="gray">
                  Add
                </Button>
              </div>
              <FieldError />
            </Field>
          </Form>
          <InviteList invites={invites} onRemove={removeInvite} />
        </DialogPanel>
        <DialogFooter>
          <DialogClose render={<Button variant="gray" />}>Cancel</DialogClose>
          <DialogClose disabled={invites.length === 0} render={<Button />}>
            {readSendLabel(invites.length)}
          </DialogClose>
        </DialogFooter>
      </DialogPopup>
    </Dialog>
  );
}
