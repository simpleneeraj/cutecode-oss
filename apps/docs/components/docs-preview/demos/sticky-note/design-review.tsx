import { Card, CardDescription, CardHeader, CardPanel, CardTitle } from "@cutecode/ui/components/card";
import { StickyNote } from "@cutecode/ui/tactile/sticky-note";
import { GalleryIcon } from "@solar-icons/react/linear/gallery";

import { stickyNoteDesignReviewStyles } from "./design-review.style";

const styles = stickyNoteDesignReviewStyles();

export function StickyNoteDesignReview() {
  return (
    <div className={styles.root()}>
      <Card>
        <CardHeader>
          <CardTitle>Homepage hero</CardTitle>
          <CardDescription>Version 3, shared by Lena for review.</CardDescription>
        </CardHeader>
        <CardPanel>
          <div className={styles.mockup()}>
            <GalleryIcon aria-hidden="true" className={styles.icon()} />
          </div>
        </CardPanel>
      </Card>
      <div className={styles.note()}>
        <StickyNote>Change the button to “Start free trial”.</StickyNote>
      </div>
    </div>
  );
}
