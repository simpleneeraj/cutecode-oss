"use client";

import { Avatar, AvatarFallback } from "@cutecode/ui/components/avatar";
import {
  ChatBubbleReactions,
  ChatConversation,
  ChatMessageAction,
  ChatMessageActionToolbar,
  ChatMessageAvatar,
  ChatMessageBubble,
  ChatMessageContent,
  ChatMessageHeader,
  ChatMessageLayout,
  ChatMessageText,
  ChatReactionChip,
  ChatReactionPicker,
  ChatReplyPreview,
  ChatReplyReference,
  ChatSide,
  useChatScroll,
} from "@cutecode/ui/components/chat";
import { Composer, ComposerActions, ComposerInput, ComposerSubmit } from "@cutecode/ui/components/composer";
import { ReplyIcon } from "@solar-icons/react/linear/reply";
import { useState } from "react";

type Message = {
  id: string;
  side: ChatSide;
  author: string;
  initials: string;
  text: string;
  reactions: string[];
  replyTo?: Message;
};

const reactionOptions = [
  { emoji: "👍", label: "Thumbs up" },
  { emoji: "❤️", label: "Heart" },
  { emoji: "🎉", label: "Party" },
  { emoji: "👀", label: "Looking" },
];

const firstMessages: Message[] = [
  { id: "1", side: ChatSide.Incoming, author: "Priya", initials: "PS", text: "The new onboarding flow is on staging.", reactions: ["🎉"] },
  { id: "2", side: ChatSide.Outgoing, author: "You", initials: "YO", text: "Looks great. The empty state reads much better now.", reactions: [] },
];

function toggleEmoji(reactions: string[], emoji: string) {
  return reactions.includes(emoji) ? reactions.filter((item) => item !== emoji) : [...reactions, emoji];
}

function showMessage(id?: string) {
  document.getElementById(`message-${id}`)?.scrollIntoView({ block: "nearest" });
}

type MessageRowProps = {
  message: Message;
  onReact: (emoji: string) => void;
  onReply: () => void;
};

function MessageRow({ message, onReact, onReply }: MessageRowProps) {
  const isIncoming = message.side === ChatSide.Incoming;

  return (
    <ChatMessageLayout id={`message-${message.id}`} side={message.side}>
      {isIncoming && (
        <ChatMessageAvatar>
          <Avatar>
            <AvatarFallback>{message.initials}</AvatarFallback>
          </Avatar>
        </ChatMessageAvatar>
      )}
      <ChatMessageContent>
        {isIncoming && <ChatMessageHeader>{message.author}</ChatMessageHeader>}
        {message.replyTo && (
          <ChatReplyReference
            author={message.replyTo.author}
            onClick={() => showMessage(message.replyTo?.id)}
            preview={message.replyTo.text}
          />
        )}
        <div className={isIncoming ? "flex items-center gap-1" : "flex flex-row-reverse items-center gap-1"}>
          <ChatMessageBubble side={message.side}>
            <ChatMessageText text={message.text} />
          </ChatMessageBubble>
          <ChatMessageActionToolbar label="Message actions">
            <ChatReactionPicker label="Add reaction" onSelect={onReact} options={reactionOptions} selected={message.reactions} />
            <ChatMessageAction label="Reply" onClick={onReply}>
              <ReplyIcon aria-hidden="true" />
            </ChatMessageAction>
          </ChatMessageActionToolbar>
        </div>
        {message.reactions.length > 0 && (
          <ChatBubbleReactions>
            {message.reactions.map((emoji) => (
              <ChatReactionChip
                count={1}
                emoji={emoji}
                key={emoji}
                label={`Remove ${emoji}`}
                onPressedChange={() => onReact(emoji)}
                pressed
              />
            ))}
          </ChatBubbleReactions>
        )}
      </ChatMessageContent>
    </ChatMessageLayout>
  );
}

export function ChatPreview() {
  const scroll = useChatScroll();
  const [messages, setMessages] = useState(firstMessages);
  const [replyTo, setReplyTo] = useState<Message | null>(null);

  function react(id: string, emoji: string) {
    setMessages(messages.map((message) => (message.id === id ? { ...message, reactions: toggleEmoji(message.reactions, emoji) } : message)));
  }

  function send(text: string) {
    const message = { id: String(messages.length + 1), side: ChatSide.Outgoing, author: "You", initials: "YO", text, reactions: [], replyTo: replyTo ?? undefined };
    setMessages([...messages, message]);
    scroll.scrollToLatest();
    setReplyTo(null);
  }

  return (
    <div className="flex h-96 w-full max-w-md flex-col overflow-hidden rounded-density-overlay edge bg-card">
      <ChatConversation jumpLabel="Latest" label="Messages in #design" scroll={scroll}>
        {messages.map((message) => (
          <MessageRow key={message.id} message={message} onReact={(emoji) => react(message.id, emoji)} onReply={() => setReplyTo(message)} />
        ))}
      </ChatConversation>
      <div className="flex flex-col gap-2 p-3">
        {replyTo && <ChatReplyPreview author={replyTo.author} onCancel={() => setReplyTo(null)} preview={replyTo.text} />}
        <Composer onSubmit={send}>
          <ComposerInput aria-label="Message #design" placeholder="Write a message…" />
          <ComposerActions>
            <ComposerSubmit />
          </ComposerActions>
        </Composer>
      </div>
    </div>
  );
}
