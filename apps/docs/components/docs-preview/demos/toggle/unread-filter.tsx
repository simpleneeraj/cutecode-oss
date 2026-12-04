"use client";

import { Toggle } from "@cutecode/ui/components/toggle";
import { LetterUnreadIcon } from "@solar-icons/react/linear/letter-unread";
import { useState } from "react";

import { toggleUnreadFilterStyles } from "./unread-filter.style";

const messages = [
  { id: "invoice", sender: "Stripe", subject: "Your invoice for November is ready", isUnread: true },
  { id: "review", sender: "Maya Chen", subject: "Left 3 comments on Homepage v2", isUnread: false },
  { id: "deploy", sender: "Vercel", subject: "Production deploy finished", isUnread: true },
  { id: "lunch", sender: "Leo Park", subject: "Lunch on Thursday?", isUnread: false },
];

const styles = toggleUnreadFilterStyles();

export function ToggleUnreadFilter() {
  const [isUnreadOnly, setIsUnreadOnly] = useState(false);
  const shownMessages = isUnreadOnly ? messages.filter((message) => message.isUnread) : messages;

  return (
    <section aria-label="Inbox" className={styles.inbox()}>
      <div className={styles.header()}>
        <span className={styles.heading()}>Inbox</span>
        <Toggle onPressedChange={setIsUnreadOnly} pressed={isUnreadOnly} size="sm" variant="outline">
          <LetterUnreadIcon aria-hidden="true" />
          Unread only
        </Toggle>
      </div>
      <ul className={styles.list()}>
        {shownMessages.map((message) => (
          <li className={styles.row()} key={message.id}>
            <span className={message.isUnread ? styles.unreadSender() : styles.sender()}>{message.sender}</span>
            <span className={styles.subject()}>{message.subject}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
