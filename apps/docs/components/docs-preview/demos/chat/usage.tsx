"use client";

import { ChatConversation, ChatMessage, ChatSide, useChatScroll } from "@cutecode/ui/components/chat";

export function ChatUsage() {
  const scroll = useChatScroll();

  return (
    <div className="flex h-48 w-full max-w-sm flex-col">
      <ChatConversation jumpLabel="Latest" label="Messages with Maya" scroll={scroll}>
        <ChatMessage author="Maya" side={ChatSide.Incoming}>
          Are we still on for 3?
        </ChatMessage>
        <ChatMessage side={ChatSide.Outgoing}>Yes, see you then.</ChatMessage>
      </ChatConversation>
    </div>
  );
}
