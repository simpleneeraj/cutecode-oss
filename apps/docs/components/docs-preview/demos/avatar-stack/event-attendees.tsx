"use client";

import { Button } from "@cutecode/ui/components/button";
import { Card, CardDescription, CardFooter, CardHeader, CardPanel, CardTitle } from "@cutecode/ui/components/card";
import { AvatarStack } from "@cutecode/ui/tactile/avatar-stack";
import { Tone } from "@cutecode/ui/tactile/tone";
import { CalendarIcon } from "@solar-icons/react/linear/calendar";
import { useState } from "react";

import { avatarStackEventAttendeesStyles } from "./event-attendees.style";

enum Reply {
  Going = "going",
  NotGoing = "not-going",
}

const guests = [
  { id: "grace", initials: "GH" },
  { id: "linus", initials: "LT" },
  { id: "margaret", initials: "MH" },
  { id: "alan", initials: "AT" },
];

const you = { id: "you", initials: "SR", tone: Tone.Accent };

type ReplyView = {
  count: string;
  action: string;
  variant: "gray" | "filled";
};

const replyViews: Record<Reply, ReplyView> = {
  [Reply.Going]: { count: "5 going, including you", action: "Can’t make it", variant: "gray" },
  [Reply.NotGoing]: { count: "4 going", action: "I’m going", variant: "filled" },
};

const styles = avatarStackEventAttendeesStyles();

function listAttendees(reply: Reply) {
  if (reply === Reply.Going) {
    return [you, ...guests];
  }
  return guests;
}

export function AvatarStackEventAttendees() {
  const [reply, setReply] = useState(Reply.NotGoing);
  const isGoing = reply === Reply.Going;
  const view = replyViews[reply];

  function toggleReply() {
    setReply(isGoing ? Reply.NotGoing : Reply.Going);
  }

  return (
    <Card className={styles.card()}>
      <CardHeader>
        <CardTitle>Design review</CardTitle>
        <CardDescription className={styles.when()}>
          <CalendarIcon aria-hidden="true" className={styles.icon()} />
          Thursday, 10:00 to 10:45
        </CardDescription>
      </CardHeader>
      <CardPanel className={styles.attendees()}>
        <AvatarStack people={listAttendees(reply)} />
        <span aria-live="polite" className={styles.count()}>
          {view.count}
        </span>
      </CardPanel>
      <CardFooter>
        <Button className={styles.reply()} onClick={toggleReply} variant={view.variant}>
          {view.action}
        </Button>
      </CardFooter>
    </Card>
  );
}
