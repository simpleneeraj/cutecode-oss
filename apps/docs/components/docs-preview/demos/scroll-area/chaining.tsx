import { ScrollArea } from "@cutecode/ui/components/scroll-area";
import { scrollAreaChainingStyles } from "./chaining.style";

const notes = Array.from({ length: 8 }, (_, index) => `Note ${index + 1}`);
const lines = Array.from({ length: 10 }, (_, index) => `Line ${index + 1}`);
const styles = scrollAreaChainingStyles();

export function ScrollAreaChaining() {
  return (
    <div style={{ height: 200, width: 240 }}>
      <ScrollArea>
        <div className={styles.content()}>
          <p>Scroll the notes to the end and the page keeps going.</p>
          <div className={styles.notesFrame()}>
            <ScrollArea overscrollContain={false}>
              <ul className={styles.notes()}>
                {notes.map((note) => (
                  <li key={note}>{note}</li>
                ))}
              </ul>
            </ScrollArea>
          </div>
          {lines.map((line) => (
            <p key={line}>{line}</p>
          ))}
        </div>
      </ScrollArea>
    </div>
  );
}
