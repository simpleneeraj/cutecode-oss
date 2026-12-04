import { Badge } from "@cutecode/ui/components/badge";
import { Card, CardDescription, CardHeader, CardTitle } from "@cutecode/ui/components/card";
import { ScrollArea } from "@cutecode/ui/components/scroll-area";

import { scrollAreaReleaseNotesStyles } from "./release-notes.style";

type Release = {
  version: string;
  date: string;
  title: string;
  summary: string;
};

const releases: Release[] = [
  {
    version: "2.8",
    date: "Dec 2",
    title: "Shared inboxes",
    summary: "Give a team one inbox and assign each thread to a teammate.",
  },
  {
    version: "2.7",
    date: "Nov 18",
    title: "Faster search",
    summary: "Search now finds messages by sender, label and attachment name.",
  },
  {
    version: "2.6",
    date: "Nov 4",
    title: "Snooze until a date",
    summary: "Pick a day and time, and the thread comes back to the top.",
  },
  {
    version: "2.5",
    date: "Oct 21",
    title: "Saved replies",
    summary: "Save an answer you send often and add it to any reply.",
  },
  {
    version: "2.4",
    date: "Oct 7",
    title: "Dark mode",
    summary: "The app follows your system setting, or you can pick one in Settings.",
  },
  {
    version: "2.3",
    date: "Sep 23",
    title: "Read receipts",
    summary: "See when a customer opens your reply. Turn it off per inbox.",
  },
];

export function ScrollAreaReleaseNotes() {
  const styles = scrollAreaReleaseNotesStyles();
  return (
    <Card className={styles.card()}>
      <CardHeader>
        <CardTitle>What’s new</CardTitle>
        <CardDescription>Updates from the last three months.</CardDescription>
      </CardHeader>
      <div className={styles.body()}>
        <ScrollArea scrollFade>
          <ol className={styles.list()}>
            {releases.map((release, index) => (
              <li className={styles.release()} key={release.version}>
                <div className={styles.meta()}>
                  <span>Version {release.version}</span>
                  <span>{release.date}</span>
                  {index === 0 && <Badge variant="info">New</Badge>}
                </div>
                <p className={styles.title()}>{release.title}</p>
                <p className={styles.summary()}>{release.summary}</p>
              </li>
            ))}
          </ol>
        </ScrollArea>
      </div>
    </Card>
  );
}
