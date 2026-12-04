import { Avatar, AvatarFallback } from "@cutecode/ui/components/avatar";

import { avatarCommentStyles } from "./comment.style";

const comments = [
  {
    id: "priya",
    author: "Priya Shah",
    initials: "PS",
    time: "2 hours ago",
    dateTime: "2026-12-04T09:30:00Z",
    text: "I pushed the new pricing copy. Can you check the yearly plan line before it ships?",
  },
  {
    id: "jordan",
    author: "Jordan Kim",
    initials: "JK",
    time: "1 hour ago",
    dateTime: "2026-12-04T10:30:00Z",
    text: "Looks good. I changed “per month” to “a month” to match the rest of the page.",
  },
];

const styles = avatarCommentStyles();

export function AvatarComment() {
  return (
    <div className={styles.thread()}>
      {comments.map((comment) => (
        <article className={styles.comment()} key={comment.id}>
          <Avatar aria-hidden="true">
            <AvatarFallback>{comment.initials}</AvatarFallback>
          </Avatar>
          <div className={styles.body()}>
            <header className={styles.header()}>
              <span className={styles.name()}>{comment.author}</span>
              <time className={styles.time()} dateTime={comment.dateTime}>
                {comment.time}
              </time>
            </header>
            <p className={styles.text()}>{comment.text}</p>
          </div>
        </article>
      ))}
    </div>
  );
}
