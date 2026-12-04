import { Skeleton } from "@cutecode/ui/components/skeleton";
import { useId } from "react";

import { skeletonFeedStyles } from "./feed.style";

const posts = [
  { id: "photo-post", hasMedia: true },
  { id: "text-post", hasMedia: false },
];

const styles = skeletonFeedStyles();

function PostPlaceholder({ hasMedia }: { hasMedia: boolean }) {
  return (
    <article className={styles.post()}>
      <div className={styles.header()}>
        <Skeleton className={styles.avatar()} />
        <div className={styles.meta()}>
          <Skeleton className={styles.name()} />
          <Skeleton className={styles.time()} />
        </div>
      </div>
      <div className={styles.body()}>
        <Skeleton className={styles.lineFull()} />
        <Skeleton className={styles.lineShort()} />
      </div>
      {hasMedia && <Skeleton className={styles.media()} />}
    </article>
  );
}

export function SkeletonFeed() {
  const titleId = useId();

  return (
    <section aria-busy="true" aria-labelledby={titleId} className={styles.feed()}>
      <h3 className={styles.title()} id={titleId}>
        Latest posts
      </h3>
      {posts.map((post) => (
        <PostPlaceholder hasMedia={post.hasMedia} key={post.id} />
      ))}
    </section>
  );
}
