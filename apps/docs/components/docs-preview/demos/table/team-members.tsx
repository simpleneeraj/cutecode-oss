"use client";

import type { ComponentProps } from "react";
import { useState } from "react";

import { Avatar, AvatarFallback } from "@cutecode/ui/components/avatar";
import { Badge } from "@cutecode/ui/components/badge";
import { Button } from "@cutecode/ui/components/button";
import { Menu, MenuItem, MenuPopup, MenuSeparator, MenuTrigger } from "@cutecode/ui/components/menu";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  TableVariant,
} from "@cutecode/ui/components/table";
import { MenuDotsIcon } from "@solar-icons/react/linear/menu-dots";

import { tableTeamMembersStyles } from "./team-members.style";

enum Role {
  Owner = "Owner",
  Admin = "Admin",
  Member = "Member",
}

enum MemberStatus {
  Active = "Active",
  Invited = "Invited",
}

type Member = {
  id: string;
  name: string;
  initials: string;
  email: string;
  role: Role;
  status: MemberStatus;
};

const roleBadges: Record<Role, ComponentProps<typeof Badge>["variant"]> = {
  [Role.Owner]: "info",
  [Role.Admin]: "secondary",
  [Role.Member]: "outline",
};

const startingMembers: Member[] = [
  { id: "maya", name: "Maya Chen", initials: "MC", email: "maya@northwind.app", role: Role.Owner, status: MemberStatus.Active },
  { id: "omar", name: "Omar Haddad", initials: "OH", email: "omar@northwind.app", role: Role.Admin, status: MemberStatus.Active },
  { id: "lena", name: "Lena Fischer", initials: "LF", email: "lena@northwind.app", role: Role.Member, status: MemberStatus.Invited },
  { id: "ravi", name: "Ravi Kumar", initials: "RK", email: "ravi@northwind.app", role: Role.Member, status: MemberStatus.Active },
];

type MemberActionsProps = { member: Member; onRemove: (id: string) => void };

function MemberActions({ member, onRemove }: MemberActionsProps) {
  const isOwner = member.role === Role.Owner;
  const isInvited = member.status === MemberStatus.Invited;
  return (
    <Menu>
      <MenuTrigger render={<Button aria-label={`Actions for ${member.name}`} size="icon-sm" variant="ghost" />}>
        <MenuDotsIcon aria-hidden="true" />
      </MenuTrigger>
      <MenuPopup align="end">
        <MenuItem>Change role</MenuItem>
        <MenuItem disabled={!isInvited}>Resend invite</MenuItem>
        <MenuSeparator />
        <MenuItem disabled={isOwner} onClick={() => onRemove(member.id)} variant="destructive">
          Remove member
        </MenuItem>
      </MenuPopup>
    </Menu>
  );
}

export function TableTeamMembers() {
  const styles = tableTeamMembersStyles();
  const [members, setMembers] = useState(startingMembers);

  function removeMember(id: string) {
    setMembers((current) => current.filter((member) => member.id !== id));
  }

  return (
    <div className={styles.frame()}>
      <Table variant={TableVariant.Card}>
        <TableHeader>
          <TableRow>
            <TableHead>Name</TableHead>
            <TableHead>Role</TableHead>
            <TableHead>Status</TableHead>
            <TableHead className={styles.actions()}>
              <span className={styles.hiddenLabel()}>Actions</span>
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {members.map((member) => (
            <TableRow key={member.id}>
              <TableCell>
                <div className={styles.person()}>
                  <Avatar>
                    <AvatarFallback>{member.initials}</AvatarFallback>
                  </Avatar>
                  <div className={styles.identity()}>
                    <span className={styles.name()}>{member.name}</span>
                    <span className={styles.email()}>{member.email}</span>
                  </div>
                </div>
              </TableCell>
              <TableCell>
                <Badge variant={roleBadges[member.role]}>{member.role}</Badge>
              </TableCell>
              <TableCell className={styles.status()}>{member.status}</TableCell>
              <TableCell className={styles.actions()}>
                <MemberActions member={member} onRemove={removeMember} />
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
