import { ScrollArea } from "@cutecode/ui/components/scroll-area";

const lines = Array.from({ length: 12 }, (_, index) => `Line ${index + 1}`);

export function ScrollAreaThumbnail() {
  return (
    <div style={{ height: 160, width: 240 }}>
      <ScrollArea>
        <ul>
          {lines.map((line) => (
            <li key={line}>{line}</li>
          ))}
        </ul>
      </ScrollArea>
    </div>
  );
}
