"use client";

import { Avatar, AvatarFallback } from "@cutecode/ui/components/avatar";
import { Button } from "@cutecode/ui/components/button";
import {
  ChatConversation,
  ChatDeliveryIndicator,
  ChatDeliveryStatus,
  ChatMessage,
  ChatSide,
  ChatTypingIndicator,
  useChatScroll,
} from "@cutecode/ui/components/chat";
import { Composer, ComposerActions, ComposerInput, ComposerSubmit } from "@cutecode/ui/components/composer";
import { Sheet, SheetDescription, SheetHeader, SheetPopup, SheetTitle, SheetTrigger } from "@cutecode/ui/components/sheet";
import { useState } from "react";

type SupportMessage = {
  id: string;
  side: ChatSide;
  text: string;
};

const firstMessages: SupportMessage[] = [
  { id: "1", side: ChatSide.Incoming, text: "Hi, I’m Sam from support. How can I help?" },
  { id: "2", side: ChatSide.Outgoing, text: "My invoice for March shows the wrong company name." },
];

function SupportAvatar() {
  return (
    <Avatar>
      <AvatarFallback>SA</AvatarFallback>
    </Avatar>
  );
}

export function ChatSupportPanel() {
  const scroll = useChatScroll();
  const [messages, setMessages] = useState(firstMessages);

  function send(text: string) {
    setMessages([...messages, { id: String(messages.length + 1), side: ChatSide.Outgoing, text }]);
    scroll.scrollToLatest();
  }

  return (
    <Sheet>
      <SheetTrigger render={<Button variant="gray" />}>Contact support</SheetTrigger>
      <SheetPopup>
        <SheetHeader>
          <SheetTitle>Support</SheetTitle>
          <SheetDescription>Sam usually replies in a few minutes.</SheetDescription>
        </SheetHeader>
        <ChatConversation jumpLabel="Latest" label="Messages with support" scroll={scroll}>
          {messages.map((message) => (
            <ChatMessage
              author="Sam"
              avatar={<SupportAvatar />}
              footer={
                message.side === ChatSide.Outgoing && <ChatDeliveryIndicator label="Delivered" status={ChatDeliveryStatus.Delivered} />
              }
              key={message.id}
              side={message.side}
            >
              {message.text}
            </ChatMessage>
          ))}
          <ChatTypingIndicator label="Sam is typing…" />
        </ChatConversation>
        <div className="p-4 pb-safe">
          <Composer onSubmit={send}>
            <ComposerInput aria-label="Message support" placeholder="Describe the problem…" />
            <ComposerActions>
              <ComposerSubmit />
            </ComposerActions>
          </Composer>
        </div>
      </SheetPopup>
    </Sheet>
  );
}
