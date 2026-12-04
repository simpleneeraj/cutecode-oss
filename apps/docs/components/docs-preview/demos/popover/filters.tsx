"use client";

import { Badge } from "@cutecode/ui/components/badge";
import { Button } from "@cutecode/ui/components/button";
import { Checkbox } from "@cutecode/ui/components/checkbox";
import { CheckboxGroup } from "@cutecode/ui/components/checkbox-group";
import { Label } from "@cutecode/ui/components/label";
import { Popover, PopoverClose, PopoverPopup, PopoverTitle, PopoverTrigger } from "@cutecode/ui/components/popover";
import { FilterIcon } from "@solar-icons/react/linear/filter";
import { useState } from "react";

import { popoverFiltersStyles } from "./filters.style";

enum IssueStatus {
  Open = "open",
  InProgress = "in-progress",
  InReview = "in-review",
  Done = "done",
}

const statusOptions = [
  { value: IssueStatus.Open, label: "Open" },
  { value: IssueStatus.InProgress, label: "In progress" },
  { value: IssueStatus.InReview, label: "In review" },
  { value: IssueStatus.Done, label: "Done" },
];

const styles = popoverFiltersStyles();

export function PopoverFilters() {
  const [statuses, setStatuses] = useState<string[]>([IssueStatus.Open, IssueStatus.InProgress]);
  const hasFilters = statuses.length > 0;

  return (
    <Popover>
      <PopoverTrigger render={<Button variant="outline" />}>
        <FilterIcon aria-hidden="true" />
        Filters
        {hasFilters && <Badge variant="secondary">{statuses.length}</Badge>}
      </PopoverTrigger>
      <PopoverPopup align="start">
        <div className={styles.panel()}>
          <PopoverTitle>Status</PopoverTitle>
          <CheckboxGroup aria-label="Status" className={styles.group()} onValueChange={setStatuses} value={statuses}>
            {statusOptions.map((option) => (
              <Label key={option.value}>
                <Checkbox value={option.value} />
                {option.label}
              </Label>
            ))}
          </CheckboxGroup>
          <div className={styles.footer()}>
            <Button disabled={!hasFilters} onClick={() => setStatuses([])} size="sm" variant="ghost">
              Clear
            </Button>
            <PopoverClose render={<Button size="sm" />}>Done</PopoverClose>
          </div>
        </div>
      </PopoverPopup>
    </Popover>
  );
}
