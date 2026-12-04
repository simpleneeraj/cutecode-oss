"use client";

import { useState } from "react";

import { Button } from "@cutecode/ui/components/button";
import { Checkbox } from "@cutecode/ui/components/checkbox";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@cutecode/ui/components/table";
import { ExportIcon } from "@solar-icons/react/linear/export";
import { TrashBinMinimalisticIcon } from "@solar-icons/react/linear/trash-bin-minimalistic";

import { tableBulkActionsStyles } from "./bulk-actions.style";

type Subscriber = { email: string; plan: string; joined: string };

const startingSubscribers: Subscriber[] = [
  { email: "priya.nair@fastmail.com", plan: "Pro yearly", joined: "Nov 28" },
  { email: "jonas@studio-berg.de", plan: "Pro monthly", joined: "Nov 21" },
  { email: "amara.okafor@gmail.com", plan: "Free", joined: "Nov 14" },
  { email: "lucas.moreau@proton.me", plan: "Pro monthly", joined: "Nov 3" },
];

const styles = tableBulkActionsStyles();

function describeSubscribers(count: number) {
  if (count === 1) {
    return "1 subscriber";
  }
  return `${count} subscribers`;
}

type SubscriberRowProps = { subscriber: Subscriber; isSelected: boolean; onToggle: (email: string) => void };

function SubscriberRow({ subscriber, isSelected, onToggle }: SubscriberRowProps) {
  return (
    <TableRow data-state={isSelected ? "selected" : undefined}>
      <TableCell>
        <Checkbox
          aria-label={`Select ${subscriber.email}`}
          checked={isSelected}
          onCheckedChange={() => onToggle(subscriber.email)}
        />
      </TableCell>
      <TableCell>
        <span className={styles.email()}>{subscriber.email}</span>
      </TableCell>
      <TableCell>{subscriber.plan}</TableCell>
      <TableCell className={styles.muted()}>{subscriber.joined}</TableCell>
    </TableRow>
  );
}

function EmptyRow({ onRestore }: { onRestore: () => void }) {
  return (
    <TableRow>
      <TableCell className={styles.empty()} colSpan={4}>
        <div className={styles.emptyContent()}>
          No subscribers left.
          <Button onClick={onRestore} size="sm" variant="gray">
            Restore list
          </Button>
        </div>
      </TableCell>
    </TableRow>
  );
}

export function TableBulkActions() {
  const [subscribers, setSubscribers] = useState(startingSubscribers);
  const [selectedEmails, setSelectedEmails] = useState<string[]>([]);
  const selectedCount = selectedEmails.length;
  const hasSelection = selectedCount > 0;
  const isAllSelected = hasSelection && selectedCount === subscribers.length;
  const isEmpty = subscribers.length === 0;

  function toggleSubscriber(email: string) {
    setSelectedEmails((current) =>
      current.includes(email) ? current.filter((selected) => selected !== email) : [...current, email],
    );
  }

  function toggleAll(checked: boolean) {
    setSelectedEmails(checked ? subscribers.map((subscriber) => subscriber.email) : []);
  }

  function deleteSelected() {
    setSubscribers((current) => current.filter((subscriber) => !selectedEmails.includes(subscriber.email)));
    setSelectedEmails([]);
  }

  return (
    <div className={styles.frame()}>
      <div className={styles.bar()}>
        <span aria-live="polite" className={styles.count()}>
          {hasSelection ? `${selectedCount} selected` : describeSubscribers(subscribers.length)}
        </span>
        <div className={styles.actions()}>
          <Button disabled={!hasSelection} size="sm" variant="gray">
            <ExportIcon aria-hidden="true" />
            Export
          </Button>
          <Button disabled={!hasSelection} onClick={deleteSelected} size="sm" variant="destructive">
            <TrashBinMinimalisticIcon aria-hidden="true" />
            Delete
          </Button>
        </div>
      </div>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>
              <Checkbox
                aria-label="Select all subscribers"
                checked={isAllSelected}
                disabled={isEmpty}
                indeterminate={hasSelection && !isAllSelected}
                onCheckedChange={toggleAll}
              />
            </TableHead>
            <TableHead>Email</TableHead>
            <TableHead>Plan</TableHead>
            <TableHead>Joined</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {subscribers.map((subscriber) => (
            <SubscriberRow
              isSelected={selectedEmails.includes(subscriber.email)}
              key={subscriber.email}
              onToggle={toggleSubscriber}
              subscriber={subscriber}
            />
          ))}
          {isEmpty && <EmptyRow onRestore={() => setSubscribers(startingSubscribers)} />}
        </TableBody>
      </Table>
    </div>
  );
}
