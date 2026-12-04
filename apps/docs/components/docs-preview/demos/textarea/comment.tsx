"use client";

import { Avatar, AvatarFallback } from "@cutecode/ui/components/avatar";
import { Button } from "@cutecode/ui/components/button";
import { Kbd, KbdGroup } from "@cutecode/ui/components/kbd";
import { Textarea } from "@cutecode/ui/components/textarea";
import { type KeyboardEvent, useState } from "react";

import { textareaCommentStyles } from "./comment.style";

type Comment = { id: number; author: string; initials: string; time: string; text: string };

const firstComment: Comment = {
  id: 1,
  author: "Priya Shah",
  initials: "PS",
  time: "2 hours ago",
  text: "The new onboarding copy is live on staging. Can you read the last step before Friday?",
};

const styles = textareaCommentStyles();

function CommentItem({ comment }: { comment: Comment }) {
  return (
    <article className={styles.comment()}>
      <Avatar aria-hidden="true">
        <AvatarFallback>{comment.initials}</AvatarFallback>
      </Avatar>
      <div className={styles.body()}>
        <header className={styles.header()}>
          <span className={styles.name()}>{comment.author}</span>
          <span className={styles.time()}>{comment.time}</span>
        </header>
        <p className={styles.text()}>{comment.text}</p>
      </div>
    </article>
  );
}

export function TextareaComment() {
  const [comments, setComments] = useState([firstComment]);
  const [draft, setDraft] = useState("");
  const text = draft.trim();

  function post() {
    if (!text) {
      return;
    }
    setComments((current) => [
      ...current,
      { id: current.length + 1, author: "You", initials: "YO", time: "Just now", text },
    ]);
    setDraft("");
  }

  function postOnShortcut(event: KeyboardEvent<HTMLTextAreaElement>) {
    const isPostShortcut = event.key === "Enter" && (event.metaKey || event.ctrlKey);
    if (!isPostShortcut) {
      return;
    }
    event.preventDefault();
    post();
  }

  return (
    <div className={styles.thread()}>
      {comments.map((comment) => (
        <CommentItem comment={comment} key={comment.id} />
      ))}
      <div className={styles.comment()}>
        <Avatar aria-hidden="true">
          <AvatarFallback>YO</AvatarFallback>
        </Avatar>
        <div className={styles.composer()}>
          <Textarea
            aria-label="Reply"
            onChange={(event) => setDraft(event.target.value)}
            onKeyDown={postOnShortcut}
            placeholder="Reply to Priya"
            size="sm"
            value={draft}
          />
          <div className={styles.footer()}>
            <span className={styles.hint()}>
              <KbdGroup>
                <Kbd>Cmd or Ctrl</Kbd>
                <Kbd>Enter</Kbd>
              </KbdGroup>
              to post
            </span>
            <Button disabled={!text} onClick={post} size="sm">
              Comment
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
