"use client";

import { Badge } from "@cutecode/ui/components/badge";
import { Composer, ComposerActions, ComposerInput, ComposerSubmit } from "@cutecode/ui/components/composer";
import { Select, SelectItem, SelectPopup, SelectTrigger, SelectValue } from "@cutecode/ui/components/select";
import { useState } from "react";

enum ReplyKind {
  Reply = "reply",
  Note = "note",
}

const replyKinds = [
  { label: "Reply", value: ReplyKind.Reply, placeholder: "Hi Sam, your refund is on its way…", send: "Send reply" },
  { label: "Internal note", value: ReplyKind.Note, placeholder: "Only your team sees this…", send: "Add note" },
];

type SentReply = {
  id: number;
  kind: ReplyKind;
  text: string;
};

function SentRow({ reply }: { reply: SentReply }) {
  const isNote = reply.kind === ReplyKind.Note;

  return (
    <li className="flex min-w-0 items-start gap-2">
      <Badge variant={isNote ? "warning" : "secondary"}>{isNote ? "Note" : "Reply"}</Badge>
      <p className="min-w-0 text-density-footnote break-words text-muted-foreground">{reply.text}</p>
    </li>
  );
}

export function ComposerInternalNote() {
  const [kind, setKind] = useState(ReplyKind.Reply);
  const [sent, setSent] = useState<SentReply[]>([]);
  const current = replyKinds.find((option) => option.value === kind) ?? replyKinds[0];

  function pickKind(value: ReplyKind | null) {
    setKind(value ?? ReplyKind.Reply);
  }

  return (
    <div className="flex w-full max-w-md min-w-0 flex-col gap-3">
      <Composer onSubmit={(text) => setSent([...sent, { id: sent.length + 1, kind, text }])}>
        <ComposerInput aria-label={`${current.label} on ticket 4821`} placeholder={current.placeholder} />
        <ComposerActions>
          <Select items={replyKinds} onValueChange={pickKind} value={kind}>
            <SelectTrigger aria-label="Reply type" className="w-auto min-w-0" size="sm">
              <SelectValue />
            </SelectTrigger>
            <SelectPopup>
              {replyKinds.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectPopup>
          </Select>
          <ComposerSubmit aria-label={current.send} />
        </ComposerActions>
      </Composer>
      <ul aria-label="Sent on this ticket" className="flex flex-col gap-2">
        {sent.map((reply) => (
          <SentRow key={reply.id} reply={reply} />
        ))}
      </ul>
    </div>
  );
}
