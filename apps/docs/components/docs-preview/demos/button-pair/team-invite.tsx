"use client";

import { Avatar, AvatarFallback } from "@cutecode/ui/components/avatar";
import { Card, CardDescription, CardHeader, CardPanel, CardTitle } from "@cutecode/ui/components/card";
import { ButtonPair } from "@cutecode/ui/tactile/button-pair";
import { useState } from "react";

import { buttonPairTeamInviteStyles } from "./team-invite.style";

enum InviteStatus {
  Pending = "pending",
  Joined = "joined",
  Declined = "declined",
}

const statusMessages: Record<InviteStatus, string> = {
  [InviteStatus.Pending]: "The invite expires in 7 days.",
  [InviteStatus.Joined]: "You joined Northwind Studio.",
  [InviteStatus.Declined]: "Invite declined. Maya can send a new one.",
};

const styles = buttonPairTeamInviteStyles();

export function ButtonPairTeamInvite() {
  const [status, setStatus] = useState(InviteStatus.Pending);

  return (
    <Card className={styles.card()}>
      <CardHeader className={styles.header()}>
        <Avatar>
          <AvatarFallback>MP</AvatarFallback>
        </Avatar>
        <div className={styles.text()}>
          <CardTitle>Join Northwind Studio</CardTitle>
          <CardDescription>Maya Patel invited you as an editor.</CardDescription>
        </div>
      </CardHeader>
      <CardPanel className={styles.panel()}>
        <ButtonPair
          label="Team invite"
          onPrimaryClick={() => setStatus(InviteStatus.Joined)}
          onSecondaryClick={() => setStatus(InviteStatus.Declined)}
          primary="Join team"
          secondary="Decline"
        />
        <span aria-live="polite" className={styles.status()}>
          {statusMessages[status]}
        </span>
      </CardPanel>
    </Card>
  );
}
