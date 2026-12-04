"use client";

import { Select, SelectItem, SelectLabel, SelectPopup, SelectTrigger, SelectValue } from "@cutecode/ui/components/select";
import { selectMultipleStyles } from "./multiple.style";

const styles = selectMultipleStyles();

const topics = [
  { label: "Comments", value: "comments" },
  { label: "Mentions", value: "mentions" },
  { label: "Weekly summary", value: "summary" },
  { label: "Product news", value: "news" },
];

function findLabel(value: string) {
  return topics.find((topic) => topic.value === value)?.label;
}

function describeTopics(value: string[]) {
  if (value.length === 0) {
    return "Nothing";
  }
  if (value.length === 1) {
    return findLabel(value[0]);
  }
  return `${value.length} topics`;
}

export function SelectMultiple() {
  return (
    <div className={styles.root()}>
      <Select defaultValue={["comments", "mentions"]} items={topics} multiple>
        <SelectLabel>Email me about</SelectLabel>
        <SelectTrigger>
          <SelectValue>{describeTopics}</SelectValue>
        </SelectTrigger>
        <SelectPopup>
          {topics.map((topic) => (
            <SelectItem key={topic.value} value={topic.value}>
              {topic.label}
            </SelectItem>
          ))}
        </SelectPopup>
      </Select>
    </div>
  );
}
