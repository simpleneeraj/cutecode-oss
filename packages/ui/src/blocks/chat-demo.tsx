"use client";

import { Fragment, useState } from "react";

import { Avatar, AvatarFallback } from "../components/avatar";
import {
  ChatBubbleReactions,
  ChatConversation,
  ChatDatePill,
  ChatDeliveryIndicator,
  ChatDeliveryStatus,
  ChatMessage,
  ChatReactionChip,
  ChatSide,
  ChatTypingIndicator,
} from "../components/chat";
import {
  Composer,
  ComposerActions,
  ComposerInput,
  ComposerItem,
  ComposerList,
  ComposerPopup,
  ComposerSubmit,
} from "../components/composer";
import { useChatScroll } from "../lib/chat-scroll";

type DemoMessage = {
  id: string;
  side: ChatSide;
  text: string;
  time: string;
};

const contact = { name: "Maya Chen", initials: "MC" };

const people = [
  { id: "maya", label: "Maya" },
  { id: "jordan", label: "Jordan" },
  { id: "priya", label: "Priya" },
];

const firstMessages: DemoMessage[] = [
  { id: "1", side: ChatSide.Incoming, text: "Morning! Did the new pricing page go live?", time: "09:12" },
  { id: "2", side: ChatSide.Outgoing, text: "It did, about ten minutes ago.", time: "09:14" },
  { id: "3", side: ChatSide.Incoming, text: "Nice. Can you ask @Jordan to check the yearly toggle?", time: "09:15" },
];

function readTime() {
  return new Intl.DateTimeFormat(undefined, { hour: "2-digit", minute: "2-digit" }).format(new Date());
}

function ContactAvatar() {
  return (
    <Avatar>
      <AvatarFallback>{contact.initials}</AvatarFallback>
    </Avatar>
  );
}

function MessageFooter({ message, hasReaction }: { message: DemoMessage; hasReaction: boolean }) {
  const isOutgoing = message.side === ChatSide.Outgoing;

  return (
    <Fragment>
      {hasReaction && <ThumbsUp />}
      <time>{message.time}</time>
      {isOutgoing && <ChatDeliveryIndicator label="Read" status={ChatDeliveryStatus.Read} />}
    </Fragment>
  );
}

function ThumbsUp() {
  const [isPressed, setPressed] = useState(false);
  const count = isPressed ? 2 : 1;

  return (
    <ChatBubbleReactions>
      <ChatReactionChip
        count={count}
        emoji="👍"
        label={`Thumbs up, ${count}`}
        onPressedChange={setPressed}
        pressed={isPressed}
      />
    </ChatBubbleReactions>
  );
}

function MessageComposer({ onSend }: { onSend: (text: string) => void }) {
  return (
    <Composer mentions={{ trigger: "@", items: people }} onSubmit={onSend}>
      <ComposerInput aria-label={`Message ${contact.name}`} placeholder="Write a message…" />
      <ComposerPopup>
        <ComposerList>{(person) => <ComposerItem key={person.id} value={person} />}</ComposerList>
      </ComposerPopup>
      <ComposerActions>
        <ComposerSubmit />
      </ComposerActions>
    </Composer>
  );
}

export function ChatDemo() {
  const scroll = useChatScroll();
  const [messages, setMessages] = useState(firstMessages);

  function send(text: string) {
    const message = { id: String(messages.length + 1), side: ChatSide.Outgoing, text, time: readTime() };
    setMessages([...messages, message]);
    scroll.scrollToLatest();
  }

  return (
    <div className="flex h-full min-h-0 w-full flex-col bg-card" data-slot="chat-demo">
      <header className="flex items-center gap-3 border-b border-border px-4 py-3">
        <ContactAvatar />
        <div className="flex flex-col">
          <span className="text-density-body font-medium">{contact.name}</span>
          <span className="text-density-caption text-muted-foreground">Online</span>
        </div>
      </header>
      <ChatConversation jumpLabel="Latest" label={`Messages with ${contact.name}`} scroll={scroll}>
        <ChatDatePill>Today</ChatDatePill>
        {messages.map((message, index) => (
          <ChatMessage
            avatar={<ContactAvatar />}
            footer={<MessageFooter hasReaction={index === 1} message={message} />}
            key={message.id}
            side={message.side}
          >
            {message.text}
          </ChatMessage>
        ))}
        <ChatTypingIndicator label={`${contact.name} is typing…`} />
      </ChatConversation>
      <div className="p-3">
        <MessageComposer onSend={send} />
      </div>
    </div>
  );
}
