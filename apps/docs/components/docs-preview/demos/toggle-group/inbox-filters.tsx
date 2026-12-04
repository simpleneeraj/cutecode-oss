"use client";

import { Card, CardDescription, CardHeader, CardPanel, CardTitle } from "@cutecode/ui/components/card";
import { ToggleGroup, ToggleGroupItem } from "@cutecode/ui/components/toggle-group";
import { useState } from "react";
import { toggleGroupInboxFiltersStyles } from "./inbox-filters.style";

enum InboxFilter {
  Unread = "unread",
  Mentions = "mentions",
  Assigned = "assigned",
}

const messages = [
  {
    sender: "Maya Chen",
    subject: "Can you review the pricing page copy?",
    filters: [InboxFilter.Unread, InboxFilter.Mentions],
  },
  { sender: "Sam Ortiz", subject: "Deploy finished for version 2.4", filters: [InboxFilter.Unread] },
  { sender: "Priya Shah", subject: "The invoice export is ready for you", filters: [InboxFilter.Mentions] },
  { sender: "Leo Park", subject: "Safari drops the blur on export", filters: [InboxFilter.Assigned] },
];

const styles = toggleGroupInboxFiltersStyles();

function describeCount(count: number) {
  if (count === 1) {
    return "1 message";
  }
  return `${count} messages`;
}

export function ToggleGroupInboxFilters() {
  const [filters, setFilters] = useState<string[]>([InboxFilter.Unread]);
  const shown = messages.filter((message) => filters.every((filter) => message.filters.some((tag) => tag === filter)));
  const hasMessages = shown.length > 0;

  return (
    <Card className={styles.card()}>
      <CardHeader>
        <CardTitle>Inbox</CardTitle>
        <CardDescription>{describeCount(shown.length)}</CardDescription>
      </CardHeader>
      <CardPanel className={styles.filters()}>
        <ToggleGroup aria-label="Filter messages" multiple onValueChange={setFilters} size="sm" value={filters}>
          <ToggleGroupItem value={InboxFilter.Unread}>Unread</ToggleGroupItem>
          <ToggleGroupItem value={InboxFilter.Mentions}>Mentions</ToggleGroupItem>
          <ToggleGroupItem value={InboxFilter.Assigned}>Assigned</ToggleGroupItem>
        </ToggleGroup>
        {hasMessages ? (
          <ul className={styles.messages()}>
            {shown.map((message) => (
              <li className={styles.message()} key={message.subject}>
                <span className={styles.sender()}>{message.sender}</span>
                <span className={styles.subject()}>{message.subject}</span>
              </li>
            ))}
          </ul>
        ) : (
          <p className={styles.empty()}>No messages match these filters. Turn one off to see more.</p>
        )}
      </CardPanel>
    </Card>
  );
}
