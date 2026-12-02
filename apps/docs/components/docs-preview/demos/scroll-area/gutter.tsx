import { ScrollArea } from "@cutecode/ui/components/scroll-area";

const lines = Array.from({ length: 12 }, (_, index) => `Line ${index + 1}`);

export function ScrollAreaGutter() {
  return (
    <div style={{ height: 160, width: 240 }}>
      <ScrollArea scrollbarGutter>
        <ul>
          {lines.map((line) => (
            <li key={line}>{line}</li>
          ))}
        </ul>
      </ScrollArea>
    </div>
  );
}
