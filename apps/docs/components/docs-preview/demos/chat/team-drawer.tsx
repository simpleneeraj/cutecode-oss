"use client";

import { Avatar, AvatarFallback, AvatarGroup, AvatarGroupCount } from "@cutecode/ui/components/avatar";
import { Button } from "@cutecode/ui/components/button";
import { ChatConversation, ChatMessage, ChatMessageText, ChatSide, useChatScroll } from "@cutecode/ui/components/chat";
import {
  Composer,
  ComposerActions,
  ComposerInput,
  ComposerItem,
  ComposerList,
  ComposerPopup,
  ComposerSubmit,
} from "@cutecode/ui/components/composer";
import { Drawer, DrawerHeader, DrawerPopup, DrawerPrimitive, DrawerTitle } from "@cutecode/ui/components/drawer";
import { useState } from "react";

type TeamMessage = {
  id: string;
  side: ChatSide;
  author: string;
  initials: string;
  text: string;
};

const team = [
  { id: "priya", label: "Priya", initials: "PS" },
  { id: "jordan", label: "Jordan", initials: "JK" },
  { id: "maya", label: "Maya", initials: "MC" },
];

const teamNames = team.map((person) => person.label);

const firstMessages: TeamMessage[] = [
  { id: "1", side: ChatSide.Incoming, author: "Priya", initials: "PS", text: "Standup moved to 10:30 today." },
  { id: "2", side: ChatSide.Incoming, author: "Jordan", initials: "JK", text: "Thanks @Priya, I’ll share the release notes there." },
];

function TeamAvatars() {
  return (
    <AvatarGroup aria-label="5 people in #launch" role="img">
      {team.map((person) => (
        <Avatar aria-hidden="true" className="size-7" key={person.id}>
          <AvatarFallback>{person.initials}</AvatarFallback>
        </Avatar>
      ))}
      <AvatarGroupCount aria-hidden="true" className="size-7">
        +2
      </AvatarGroupCount>
    </AvatarGroup>
  );
}

function TeamComposer({ onSend }: { onSend: (text: string) => void }) {
  return (
    <Composer mentions={{ trigger: "@", items: team }} onSubmit={onSend}>
      <ComposerInput aria-label="Message #launch" placeholder="Type @ to mention someone…" />
      <ComposerPopup>
        <ComposerList>{(person) => <ComposerItem key={person.id} value={person} />}</ComposerList>
      </ComposerPopup>
      <ComposerActions>
        <ComposerSubmit />
      </ComposerActions>
    </Composer>
  );
}

export function ChatTeamDrawer() {
  const scroll = useChatScroll();
  const [messages, setMessages] = useState(firstMessages);

  function send(text: string) {
    setMessages([...messages, { id: String(messages.length + 1), side: ChatSide.Outgoing, author: "You", initials: "YO", text }]);
    scroll.scrollToLatest();
  }

  return (
    <Drawer>
      <DrawerPrimitive.Trigger render={<Button variant="gray" />}>Open #launch</DrawerPrimitive.Trigger>
      <DrawerPopup>
        <DrawerHeader className="flex-row items-center justify-between">
          <DrawerTitle>#launch</DrawerTitle>
          <TeamAvatars />
        </DrawerHeader>
        <div className="flex h-80 flex-col">
          <ChatConversation jumpLabel="Latest" label="Messages in #launch" scroll={scroll}>
            {messages.map((message) => (
              <ChatMessage
                author={message.author}
                avatar={
                  <Avatar>
                    <AvatarFallback>{message.initials}</AvatarFallback>
                  </Avatar>
                }
                key={message.id}
                side={message.side}
              >
                <ChatMessageText mentions={teamNames} text={message.text} />
              </ChatMessage>
            ))}
          </ChatConversation>
        </div>
        <div className="p-3 pb-safe">
          <TeamComposer onSend={send} />
        </div>
      </DrawerPopup>
    </Drawer>
  );
}
