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

export function ScrollAreaFade() {
  return (
    <div style={{ height: 160, width: 240 }}>
      <ScrollArea scrollFade>
        <ul>
          {channels.map((channel) => (
            <li key={channel}>{channel}</li>
          ))}
        </ul>
      </ScrollArea>
    </div>
  );
}
