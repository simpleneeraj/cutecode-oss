import { ScrollArea } from "@cutecode/ui/components/scroll-area";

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

export function ScrollAreaGutter() {
  return (
    <div style={{ height: 160, width: 240 }}>
      <ScrollArea scrollbarGutter>
        <ul>
          {channels.map((channel) => (
            <li key={channel}>{channel}</li>
          ))}
        </ul>
      </ScrollArea>
    </div>
  );
}
