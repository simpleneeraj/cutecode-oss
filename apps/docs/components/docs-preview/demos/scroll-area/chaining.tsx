import { ScrollArea } from "@cutecode/ui/components/scroll-area";
import { scrollAreaChainingStyles } from "./chaining.style";

const notes = [
  "Book the venue",
  "Send the invites",
  "Order the snacks",
  "Test the projector",
  "Print the name tags",
  "Set up the stream",
  "Write the welcome talk",
  "Share the slides",
];
const agenda = [
  "9:00 Doors open",
  "9:30 Welcome talk",
  "10:00 Product roadmap",
  "11:00 Coffee break",
  "11:30 Customer stories",
  "12:30 Lunch",
  "13:30 Workshops",
  "15:00 Q and A",
  "16:00 Closing notes",
  "16:30 Drinks",
];
const styles = scrollAreaChainingStyles();

export function ScrollAreaChaining() {
  return (
    <div style={{ height: 200, width: 240 }}>
      <ScrollArea>
        <div className={styles.content()}>
          <p>Scroll the checklist to the end and the agenda keeps going.</p>
          <div className={styles.notesFrame()}>
            <ScrollArea overscrollContain={false}>
              <ul className={styles.notes()}>
                {notes.map((note) => (
                  <li key={note}>{note}</li>
                ))}
              </ul>
            </ScrollArea>
          </div>
          {agenda.map((item) => (
            <p key={item}>{item}</p>
          ))}
        </div>
      </ScrollArea>
    </div>
  );
}
