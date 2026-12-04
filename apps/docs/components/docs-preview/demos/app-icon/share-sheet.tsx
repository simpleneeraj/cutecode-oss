"use client";

import { Button } from "@cutecode/ui/components/button";
import { AppIcon } from "@cutecode/ui/tactile/app-icon";
import { Tone } from "@cutecode/ui/tactile/tone";
import type { Icon } from "@solar-icons/react/lib/types";
import { ChecklistIcon } from "@solar-icons/react/linear/checklist";
import { ChatRoundIcon } from "@solar-icons/react/linear/chat-round";
import { FolderIcon } from "@solar-icons/react/linear/folder";
import { LetterIcon } from "@solar-icons/react/linear/letter";
import { NotesIcon } from "@solar-icons/react/linear/notes";
import { useState } from "react";

import { appIconShareSheetStyles } from "./share-sheet.style";

enum ShareTarget {
  Messages = "Messages",
  Mail = "Mail",
  Notes = "Notes",
  Files = "Files",
  Reminders = "Reminders",
}

const shareTargets: { target: ShareTarget; icon: Icon }[] = [
  { target: ShareTarget.Messages, icon: ChatRoundIcon },
  { target: ShareTarget.Mail, icon: LetterIcon },
  { target: ShareTarget.Notes, icon: NotesIcon },
  { target: ShareTarget.Files, icon: FolderIcon },
  { target: ShareTarget.Reminders, icon: ChecklistIcon },
];

const styles = appIconShareSheetStyles();

export function AppIconShareSheet() {
  const [selectedTarget, setSelectedTarget] = useState(ShareTarget.Messages);
  const [sentTarget, setSentTarget] = useState<ShareTarget | null>(null);
  const status = sentTarget ? `Shared to ${sentTarget}.` : "";

  function selectTarget(target: ShareTarget) {
    setSelectedTarget(target);
    setSentTarget(null);
  }

  return (
    <div className={styles.root()}>
      <div className={styles.header()}>
        <p className={styles.title()}>Q4 report.pdf</p>
        <p className={styles.detail()}>2.4 MB, PDF</p>
      </div>
      <div aria-label="Share to" className={styles.strip()} role="group">
        {shareTargets.map(({ target, icon }) => {
          const isSelected = target === selectedTarget;
          return (
            <button
              aria-pressed={isSelected}
              className={styles.target()}
              key={target}
              onClick={() => selectTarget(target)}
              type="button"
            >
              <AppIcon icon={icon} tone={isSelected ? Tone.Accent : Tone.Neutral} />
              <span className={styles.name()}>{target}</span>
            </button>
          );
        })}
      </div>
      <div className={styles.footer()}>
        <Button onClick={() => setSentTarget(selectedTarget)}>Share to {selectedTarget}</Button>
        <p aria-live="polite" className={styles.status()}>
          {status}
        </p>
      </div>
    </div>
  );
}
