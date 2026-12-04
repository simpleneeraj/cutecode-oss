import { ScrollArea } from "@cutecode/ui/components/scroll-area";
import { scrollAreaWideStyles } from "./wide.style";

const columns = Array.from({ length: 8 }, (_, index) => `Column ${index + 1}`);
const styles = scrollAreaWideStyles();

export function ScrollAreaWide() {
  return (
    <div style={{ width: 240 }}>
      <ScrollArea clampContentMinWidth={false}>
        <div className={styles.row()}>
          {columns.map((column) => (
            <p className={styles.column()} key={column}>
              {column}
            </p>
          ))}
        </div>
      </ScrollArea>
    </div>
  );
}
