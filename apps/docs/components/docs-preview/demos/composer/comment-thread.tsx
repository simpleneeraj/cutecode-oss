"use client";

import { Avatar, AvatarFallback } from "@cutecode/ui/components/avatar";
import {
  Composer,
  ComposerActions,
  ComposerInput,
  ComposerItem,
  ComposerList,
  ComposerPopup,
  ComposerSubmit,
} from "@cutecode/ui/components/composer";
import { useState } from "react";

type Comment = {
  id: number;
  author: string;
  time: string;
  text: string;
};

const teammates = [
  { id: "priya", label: "Priya Shah" },
  { id: "jordan", label: "Jordan Kim" },
  { id: "maya", label: "Maya Chen" },
];

const firstComments: Comment[] = [
  { id: 1, author: "Priya Shah", time: "10:12", text: "The new pricing table looks good. Can we move the yearly toggle above the cards?" },
  { id: 2, author: "Jordan Kim", time: "10:20", text: "Yes, I'll push that before the review at 3." },
];

function readInitials(name: string) {
  return name
    .split(" ")
    .map((word) => word.charAt(0))
    .join("");
}

function CommentRow({ comment }: { comment: Comment }) {
  return (
    <li className="flex min-w-0 gap-2.5">
      <Avatar className="size-7 shrink-0">
        <AvatarFallback>{readInitials(comment.author)}</AvatarFallback>
      </Avatar>
      <div className="flex min-w-0 flex-col gap-0.5">
        <p className="flex min-w-0 items-baseline gap-2 text-density-footnote">
          <span className="truncate font-medium text-foreground">{comment.author}</span>
          <span className="shrink-0 text-muted-foreground">{comment.time}</span>
        </p>
        <p className="text-density-body break-words text-foreground">{comment.text}</p>
      </div>
    </li>
  );
}

export function ComposerCommentThread() {
  const [comments, setComments] = useState(firstComments);

  function addComment(text: string) {
    setComments([...comments, { id: comments.length + 1, author: "You", time: "Now", text }]);
  }

  return (
    <section aria-label="Comments on Pricing page" className="flex w-full max-w-md min-w-0 flex-col gap-4">
      <ol className="flex flex-col gap-3">
        {comments.map((comment) => (
          <CommentRow comment={comment} key={comment.id} />
        ))}
      </ol>
      <Composer mentions={{ trigger: "@", items: teammates }} onSubmit={addComment}>
        <ComposerInput aria-label="Add a comment" placeholder="Reply, or type @ to loop someone in…" />
        <ComposerPopup>
          <ComposerList label="Teammates">
            {(teammate) => (
              <ComposerItem key={teammate.id} value={teammate}>
                <Avatar className="size-6">
                  <AvatarFallback>{readInitials(teammate.label)}</AvatarFallback>
                </Avatar>
                {teammate.label}
              </ComposerItem>
            )}
          </ComposerList>
        </ComposerPopup>
        <ComposerActions>
          <ComposerSubmit aria-label="Post comment" />
        </ComposerActions>
      </Composer>
    </section>
  );
}
