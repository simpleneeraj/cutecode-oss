"use client";

import { Avatar, AvatarFallback } from "@cutecode/ui/components/avatar";
import { Button } from "@cutecode/ui/components/button";
import { ChatConversation, ChatMessage, ChatSide, useChatScroll } from "@cutecode/ui/components/chat";
import { Composer, ComposerActions, ComposerInput, ComposerSubmit } from "@cutecode/ui/components/composer";
import {
  Drawer,
  DrawerDescription,
  DrawerHeader,
  DrawerPopup,
  DrawerPrimitive,
  DrawerTitle,
} from "@cutecode/ui/components/drawer";
import { ChatRoundDotsIcon } from "@solar-icons/react/linear/chat-round-dots";
import { useState } from "react";

import { drawerChatComposerStyles } from "./chat-composer.style";

type HostMessage = {
  id: string;
  side: ChatSide;
  text: string;
};

const firstMessages: HostMessage[] = [
  { id: "1", side: ChatSide.Incoming, text: "Hi Ana, thanks for booking. Check-in is from 3 pm." },
  { id: "2", side: ChatSide.Outgoing, text: "Great, is there somewhere to leave bags before that?" },
  { id: "3", side: ChatSide.Incoming, text: "Yes, the café downstairs keeps them for free. Just give them your name." },
];

const styles = drawerChatComposerStyles();

const hostAvatar = (
  <Avatar>
    <AvatarFallback>MS</AvatarFallback>
  </Avatar>
);

export function DrawerChatComposer() {
  const scroll = useChatScroll();
  const [messages, setMessages] = useState(firstMessages);

  function send(text: string) {
    setMessages([...messages, { id: String(messages.length + 1), side: ChatSide.Outgoing, text }]);
    scroll.scrollToLatest();
  }

  return (
    <Drawer>
      <DrawerPrimitive.Trigger render={<Button variant="gray" />}>
        <ChatRoundDotsIcon aria-hidden="true" />
        Message host
      </DrawerPrimitive.Trigger>
      <DrawerPopup>
        <DrawerHeader>
          <DrawerTitle>Marta</DrawerTitle>
          <DrawerDescription>Host of Alfama loft, 12 to 15 March</DrawerDescription>
        </DrawerHeader>
        <div className={styles.conversation()}>
          <ChatConversation jumpLabel="Latest" label="Messages with Marta" scroll={scroll}>
            {messages.map((message) => (
              <ChatMessage author="Marta" avatar={hostAvatar} key={message.id} side={message.side}>
                {message.text}
              </ChatMessage>
            ))}
          </ChatConversation>
        </div>
        <div className={styles.composer()}>
          <Composer onSubmit={send}>
            <ComposerInput aria-label="Message Marta" placeholder="Ask about check-in, parking or the area…" />
            <ComposerActions>
              <ComposerSubmit />
            </ComposerActions>
          </Composer>
        </div>
      </DrawerPopup>
    </Drawer>
  );
}
