import { Avatar, AvatarFallback } from "@cutecode/ui/components/avatar";
import { StickyNote } from "@cutecode/ui/tactile/sticky-note";

import { stickyNoteSignedStyles } from "./signed.style";

const styles = stickyNoteSignedStyles();

export function StickyNoteSigned() {
  return (
    <StickyNote>
      <div className={styles.body()}>
        <p>Call Northwind back after 3 PM. They want the yearly plan.</p>
        <p className={styles.signature()}>
          <Avatar className={styles.avatar()}>
            <AvatarFallback>AL</AvatarFallback>
          </Avatar>
          <span className={styles.name()}>Ada, 2:40 PM</span>
        </p>
      </div>
    </StickyNote>
  );
}
