"use client";

import { Avatar, AvatarFallback } from "@cutecode/ui/components/avatar";
import { Badge } from "@cutecode/ui/components/badge";
import { Button } from "@cutecode/ui/components/button";
import { Checkbox } from "@cutecode/ui/components/checkbox";
import { Label } from "@cutecode/ui/components/label";
import {
  Sheet,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetPanel,
  SheetPopup,
  SheetTitle,
  SheetTrigger,
} from "@cutecode/ui/components/sheet";
import { CheckCircleIcon } from "@solar-icons/react/linear/check-circle";
import { useState } from "react";
import { sheetTaskDetailsStyles } from "./task-details.style";

const styles = sheetTaskDetailsStyles();

enum TaskStatus {
  InProgress = "in-progress",
  Done = "done",
}

const subtasks = [
  { id: "csv", label: "Add the CSV option to the export menu" },
  { id: "dates", label: "Format dates in the customer’s timezone" },
  { id: "totals", label: "Round totals to two decimals" },
  { id: "test", label: "Test with an invoice of 500 rows" },
];

function StatusBadge({ status }: { status: TaskStatus }) {
  if (status === TaskStatus.Done) {
    return <Badge variant="success">Done</Badge>;
  }
  return <Badge variant="info">In progress</Badge>;
}

function TaskProperties({ status }: { status: TaskStatus }) {
  return (
    <dl className={styles.properties()}>
      <dt className={styles.term()}>Status</dt>
      <dd className={styles.value()}>
        <StatusBadge status={status} />
      </dd>
      <dt className={styles.term()}>Assignee</dt>
      <dd className={styles.value()}>
        <Avatar className={styles.avatar()}>
          <AvatarFallback>JK</AvatarFallback>
        </Avatar>
        <span className={styles.valueText()}>Jonas Keller</span>
      </dd>
      <dt className={styles.term()}>Due</dt>
      <dd className={styles.value()}>
        <span className={styles.valueText()}>Friday, 11 December</span>
      </dd>
    </dl>
  );
}

type SubtaskItemProps = { isChecked: boolean; label: string; onCheckedChange: (checked: boolean) => void };

function SubtaskItem({ isChecked, label, onCheckedChange }: SubtaskItemProps) {
  return (
    <Label className={styles.check()} data-done={isChecked || undefined}>
      <Checkbox checked={isChecked} onCheckedChange={onCheckedChange} />
      {label}
    </Label>
  );
}

function StatusButton({ isDone, onToggle }: { isDone: boolean; onToggle: () => void }) {
  if (isDone) {
    return (
      <Button onClick={onToggle} variant="gray">
        Reopen task
      </Button>
    );
  }
  return (
    <Button onClick={onToggle}>
      <CheckCircleIcon aria-hidden="true" />
      Mark as done
    </Button>
  );
}

export function SheetTaskDetails() {
  const [status, setStatus] = useState(TaskStatus.InProgress);
  const [doneIds, setDoneIds] = useState<string[]>(["csv"]);
  const isDone = status === TaskStatus.Done;

  function toggleSubtask(id: string, checked: boolean) {
    setDoneIds((current) => (checked ? [...current, id] : current.filter((doneId) => doneId !== id)));
  }

  function toggleStatus() {
    setStatus(isDone ? TaskStatus.InProgress : TaskStatus.Done);
  }

  return (
    <Sheet>
      <SheetTrigger render={<Button variant="gray" />}>Open NW-214</SheetTrigger>
      <SheetPopup variant="inset">
        <SheetHeader>
          <SheetTitle>Fix the invoice export</SheetTitle>
          <SheetDescription>NW-214 in Billing</SheetDescription>
        </SheetHeader>
        <SheetPanel className={styles.body()}>
          <TaskProperties status={status} />
          <section className={styles.section()}>
            <h3 className={styles.heading()}>Description</h3>
            <p className={styles.summary()}>
              Customers on the Team plan get a blank file when they export more than 200 invoices.
            </p>
          </section>
          <section className={styles.section()}>
            <h3 className={styles.heading()}>
              Subtasks, {doneIds.length} of {subtasks.length} done
            </h3>
            <div className={styles.checklist()}>
              {subtasks.map((subtask) => (
                <SubtaskItem
                  isChecked={doneIds.includes(subtask.id)}
                  key={subtask.id}
                  label={subtask.label}
                  onCheckedChange={(checked) => toggleSubtask(subtask.id, checked)}
                />
              ))}
            </div>
          </section>
        </SheetPanel>
        <SheetFooter>
          <StatusButton isDone={isDone} onToggle={toggleStatus} />
        </SheetFooter>
      </SheetPopup>
    </Sheet>
  );
}
