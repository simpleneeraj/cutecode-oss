import { ScrollArea } from "@cutecode/ui/components/scroll-area";

import { scrollAreaFillStyles } from "./fill.style";

const channels = [
  "General",
  "Announcements",
  "Design",
  "Engineering",
  "Launch plan",
  "Customer support",
  "Billing",
  "Hiring",
  "Marketing",
  "Sales",
  "Feedback",
  "Random",
];

export function ScrollAreaFill() {
  const styles = scrollAreaFillStyles();
  return (
    <div style={{ height: 160, width: 240 }}>
      <ScrollArea fill>
        <div className={styles.lines()}>
          {channels.map((channel) => (
            <p key={channel}>{channel}</p>
          ))}
        </div>
      </ScrollArea>
    </div>
  );
}
