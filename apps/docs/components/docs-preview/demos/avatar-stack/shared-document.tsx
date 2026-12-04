import { Button } from "@cutecode/ui/components/button";
import { Card, CardPanel } from "@cutecode/ui/components/card";
import { AvatarStack } from "@cutecode/ui/tactile/avatar-stack";
import { Tone } from "@cutecode/ui/tactile/tone";
import { FileTextIcon } from "@solar-icons/react/linear/file-text";
import { ShareIcon } from "@solar-icons/react/linear/share";

import { avatarStackSharedDocumentStyles } from "./shared-document.style";

const editors = [
  { id: "ada", initials: "AL", tone: Tone.Accent },
  { id: "grace", initials: "GH" },
  { id: "linus", initials: "LT" },
  { id: "margaret", initials: "MH" },
];

const styles = avatarStackSharedDocumentStyles();

export function AvatarStackSharedDocument() {
  return (
    <Card className={styles.card()}>
      <CardPanel className={styles.panel()}>
        <div className={styles.document()}>
          <FileTextIcon aria-hidden="true" className={styles.icon()} />
          <div className={styles.details()}>
            <span className={styles.title()}>Q3 launch plan</span>
            <span className={styles.meta()}>Edited 2 hours ago by Ada Lovelace</span>
          </div>
        </div>
        <div className={styles.sharing()}>
          <AvatarStack people={editors} />
          <span className={styles.editors()}>Ada, Grace and 2 others can edit</span>
          <Button className={styles.share()} size="sm" variant="gray">
            <ShareIcon aria-hidden="true" />
            Share
          </Button>
        </div>
      </CardPanel>
    </Card>
  );
}
