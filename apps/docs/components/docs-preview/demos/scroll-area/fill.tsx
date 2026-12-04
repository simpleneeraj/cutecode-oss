import { ScrollArea } from "@cutecode/ui/components/scroll-area";

import { scrollAreaFillStyles } from "./fill.style";

const lines = Array.from({ length: 12 }, (_, index) => `Line ${index + 1}`);

export function ScrollAreaFill() {
  const styles = scrollAreaFillStyles();
  return (
    <div style={{ height: 160, width: 240 }}>
      <ScrollArea fill>
        <div className={styles.lines()}>
          {lines.map((line) => (
            <p key={line}>{line}</p>
          ))}
        </div>
      </ScrollArea>
    </div>
  );
}
