import { Badge } from "@cutecode/ui/components/badge";
import { Tabs, TabsList, TabsPanel, TabsTab } from "@cutecode/ui/components/tabs";
import { ChatRoundLineIcon } from "@solar-icons/react/linear/chat-round-line";
import { FileTextIcon } from "@solar-icons/react/linear/file-text";
import { GitCommitIcon } from "@solar-icons/react/linear/git-commit";
import type { ReactNode } from "react";

import { tabsPullRequestStyles } from "./pull-request.style";

const pullRequest = {
  comments: [
    { id: "comment-1", title: "Looks good. One question on the retry delay.", detail: "Maya Chen, 2 hours ago" },
    { id: "comment-2", title: "Moved the delay into the config file.", detail: "Sam Ortiz, 1 hour ago" },
  ],
  commits: [
    { id: "a41f9c2", title: "Retry failed uploads three times", detail: "a41f9c2, Sam Ortiz" },
    { id: "7be03d1", title: "Show upload errors in the file row", detail: "7be03d1, Sam Ortiz" },
    { id: "c90e4a8", title: "Move retry delay into config", detail: "c90e4a8, Sam Ortiz" },
  ],
  files: [
    { id: "upload-queue", title: "src/upload/upload-queue.ts", detail: "42 lines added, 8 removed" },
    { id: "file-row", title: "src/files/file-row.tsx", detail: "17 lines added, 3 removed" },
  ],
};

type PullRequestItem = (typeof pullRequest.commits)[number];

const styles = tabsPullRequestStyles();

function ItemRows({ items, icon }: { items: PullRequestItem[]; icon: ReactNode }) {
  return items.map((item) => (
    <div className={styles.row()} key={item.id}>
      {icon}
      <div className={styles.text()}>
        <p className={styles.title()}>{item.title}</p>
        <p className={styles.detail()}>{item.detail}</p>
      </div>
    </div>
  ));
}

export function TabsPullRequest() {
  return (
    <Tabs className={styles.root()} defaultValue="commits">
      <TabsList className={styles.list()} variant="underline">
        <TabsTab value="comments">
          Comments
          <Badge variant="secondary">{pullRequest.comments.length}</Badge>
        </TabsTab>
        <TabsTab value="commits">
          Commits
          <Badge variant="secondary">{pullRequest.commits.length}</Badge>
        </TabsTab>
        <TabsTab value="files">
          Files
          <Badge variant="secondary">{pullRequest.files.length}</Badge>
        </TabsTab>
      </TabsList>
      <TabsPanel className={styles.panel()} value="comments">
        <ItemRows icon={<ChatRoundLineIcon aria-hidden="true" className={styles.icon()} />} items={pullRequest.comments} />
      </TabsPanel>
      <TabsPanel className={styles.panel()} value="commits">
        <ItemRows icon={<GitCommitIcon aria-hidden="true" className={styles.icon()} />} items={pullRequest.commits} />
      </TabsPanel>
      <TabsPanel className={styles.panel()} value="files">
        <ItemRows icon={<FileTextIcon aria-hidden="true" className={styles.icon()} />} items={pullRequest.files} />
      </TabsPanel>
    </Tabs>
  );
}
