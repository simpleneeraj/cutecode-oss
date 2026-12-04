"use client";

import { Button } from "@cutecode/ui/components/button";
import { Menu, MenuItem, MenuPopup, MenuSeparator, MenuTrigger } from "@cutecode/ui/components/menu";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@cutecode/ui/components/table";
import { LetterIcon } from "@solar-icons/react/linear/letter";
import { MenuDotsIcon } from "@solar-icons/react/linear/menu-dots";
import { PenIcon } from "@solar-icons/react/linear/pen";
import { UserMinusIcon } from "@solar-icons/react/linear/user-minus";
import { useState } from "react";

enum MemberRole {
  Owner = "Owner",
  Editor = "Editor",
  Viewer = "Viewer",
}

type Member = { email: string; name: string; role: MemberRole };

const team: Member[] = [
  { email: "maya.patel@northwind.studio", name: "Maya Patel", role: MemberRole.Owner },
  { email: "leo.martin@northwind.studio", name: "Leo Martin", role: MemberRole.Editor },
  { email: "sara.kim@northwind.studio", name: "Sara Kim", role: MemberRole.Viewer },
];

function MemberActions({ member, onRemove }: { member: Member; onRemove: () => void }) {
  const isOwner = member.role === MemberRole.Owner;

  return (
    <Menu>
      <MenuTrigger render={<Button aria-label={`Actions for ${member.name}`} size="icon-sm" variant="ghost" />}>
        <MenuDotsIcon aria-hidden="true" />
      </MenuTrigger>
      <MenuPopup align="end">
        <MenuItem>
          <PenIcon aria-hidden="true" />
          Change role
        </MenuItem>
        <MenuItem>
          <LetterIcon aria-hidden="true" />
          Resend invite
        </MenuItem>
        <MenuSeparator />
        <MenuItem disabled={isOwner} onClick={onRemove} variant="destructive">
          <UserMinusIcon aria-hidden="true" />
          Remove from team
        </MenuItem>
      </MenuPopup>
    </Menu>
  );
}

function MemberRow({ member, onRemove }: { member: Member; onRemove: () => void }) {
  return (
    <TableRow>
      <TableCell className="max-w-48">
        <div className="flex min-w-0 flex-col">
          <span className="truncate font-medium">{member.name}</span>
          <span className="truncate text-muted-foreground">{member.email}</span>
        </div>
      </TableCell>
      <TableCell>{member.role}</TableCell>
      <TableCell className="text-end">
        <MemberActions member={member} onRemove={onRemove} />
      </TableCell>
    </TableRow>
  );
}

export function MenuRowActions() {
  const [members, setMembers] = useState(team);
  const hasTeammates = members.length > 1;

  function removeMember(email: string) {
    setMembers((current) => current.filter((member) => member.email !== email));
  }

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Member</TableHead>
          <TableHead>Role</TableHead>
          <TableHead className="text-end">
            <span className="sr-only">Actions</span>
          </TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {members.map((member) => (
          <MemberRow key={member.email} member={member} onRemove={() => removeMember(member.email)} />
        ))}
        {hasTeammates ? null : (
          <TableRow>
            <TableCell className="text-muted-foreground" colSpan={3}>
              No one else is on this team.
            </TableCell>
          </TableRow>
        )}
      </TableBody>
    </Table>
  );
}
