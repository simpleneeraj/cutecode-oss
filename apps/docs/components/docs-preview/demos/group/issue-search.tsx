"use client";

import { Button } from "@cutecode/ui/components/button";
import { Group } from "@cutecode/ui/components/group";
import { Input } from "@cutecode/ui/components/input";
import { Select, SelectItem, SelectPopup, SelectTrigger, SelectValue } from "@cutecode/ui/components/select";
import { useState } from "react";

import { groupIssueSearchStyles } from "./issue-search.style";

const styles = groupIssueSearchStyles();

enum IssueState {
  Open = "open",
  Closed = "closed",
  All = "all",
}

const issueStates = [
  { label: "Open", value: IssueState.Open },
  { label: "Closed", value: IssueState.Closed },
  { label: "All issues", value: IssueState.All },
];

export function GroupIssueSearch() {
  const [issueState, setIssueState] = useState(IssueState.Open);
  const [query, setQuery] = useState("");

  function changeIssueState(next: IssueState | null) {
    if (next) {
      setIssueState(next);
    }
  }

  return (
    <Group className={styles.group()}>
      <Select items={issueStates} onValueChange={changeIssueState} value={issueState}>
        <SelectTrigger aria-label="Issue state" className={styles.state()}>
          <SelectValue />
        </SelectTrigger>
        <SelectPopup>
          {issueStates.map((item) => (
            <SelectItem key={item.value} value={item.value}>
              {item.label}
            </SelectItem>
          ))}
        </SelectPopup>
      </Select>
      <Input
        aria-label="Search issues"
        className={styles.input()}
        enterKeyHint="search"
        onValueChange={setQuery}
        placeholder="Export fails on Safari"
        type="text"
        value={query}
      />
      <Button variant="gray">Search</Button>
    </Group>
  );
}
