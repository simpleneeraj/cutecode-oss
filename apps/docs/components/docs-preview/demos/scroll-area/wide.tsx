import { ScrollArea } from "@cutecode/ui/components/scroll-area";
import { scrollAreaWideStyles } from "./wide.style";

const months = ["January", "February", "March", "April", "May", "June", "July", "August"];
const styles = scrollAreaWideStyles();

export function ScrollAreaWide() {
  return (
    <div style={{ width: 240 }}>
      <ScrollArea clampContentMinWidth={false}>
        <div className={styles.row()}>
          {months.map((month) => (
            <p className={styles.column()} key={month}>
              {month}
            </p>
          ))}
        </div>
      </ScrollArea>
    </div>
  );
}
