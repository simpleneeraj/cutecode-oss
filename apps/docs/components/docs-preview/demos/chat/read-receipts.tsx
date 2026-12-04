"use client";

import { Avatar, AvatarFallback } from "@cutecode/ui/components/avatar";
import {
  ChatBubble,
  ChatDeliveryIndicator,
  ChatDeliveryStatus,
  ChatMessageAction,
  ChatMessageActionToolbar,
  ChatMessageContent,
  ChatMessageFooter,
  ChatMessageInfo,
  ChatMessageLayout,
  ChatMessageText,
  ChatSide,
  type ChatMember,
} from "@cutecode/ui/components/chat";
import { Dialog, DialogHeader, DialogPanel, DialogPopup, DialogTitle } from "@cutecode/ui/components/dialog";
import { CheckIcon } from "@solar-icons/react/linear/check";
import { CheckReadIcon } from "@solar-icons/react/linear/check-read";
import { InfoCircleIcon } from "@solar-icons/react/linear/info-circle";
import { Fragment, useState } from "react";

const messageText = "Release notes are in the doc. Please read them before the 10:30 standup.";

function createMember(id: string, name: string, initials: string, time: string, isDimmed = false): ChatMember {
  return {
    id,
    name,
    isDimmed,
    avatar: (
      <Avatar>
        <AvatarFallback>{initials}</AvatarFallback>
      </Avatar>
    ),
    action: <time className="shrink-0 text-density-caption text-muted-foreground">{time}</time>,
  };
}

const infoGroups = [
  {
    id: "read",
    label: "Read by",
    icon: <CheckReadIcon aria-hidden="true" />,
    members: [createMember("priya", "Priya Shah", "PS", "09:14"), createMember("jordan", "Jordan Kim", "JK", "09:20")],
  },
  {
    id: "delivered",
    label: "Delivered to",
    icon: <CheckIcon aria-hidden="true" />,
    members: [
      createMember("maya", "Maya Chen", "MC", "09:12", true),
      createMember("alex", "Alexandra Okonkwo-Fitzgerald", "AO", "09:12", true),
    ],
  },
];

function MessageMetadata() {
  return (
    <Fragment>
      <time>09:12</time>
      <ChatDeliveryIndicator label="Delivered" status={ChatDeliveryStatus.Delivered} />
    </Fragment>
  );
}

export function ChatReadReceipts() {
  const [isOpen, setOpen] = useState(false);

  return (
    <div className="flex w-full max-w-sm flex-col">
      <ChatMessageLayout side={ChatSide.Outgoing}>
        <ChatMessageActionToolbar label="Message actions">
          <ChatMessageAction label="Message info" onClick={() => setOpen(true)}>
            <InfoCircleIcon aria-hidden="true" />
          </ChatMessageAction>
        </ChatMessageActionToolbar>
        <ChatMessageContent>
          <ChatBubble side={ChatSide.Outgoing}>
            <ChatMessageText text={messageText} />
          </ChatBubble>
          <ChatMessageFooter>
            <MessageMetadata />
          </ChatMessageFooter>
        </ChatMessageContent>
      </ChatMessageLayout>
      <Dialog onOpenChange={setOpen} open={isOpen}>
        <DialogPopup>
          <DialogHeader>
            <DialogTitle>Message info</DialogTitle>
          </DialogHeader>
          <DialogPanel>
            <ChatMessageInfo
              groups={infoGroups}
              message={
                <ChatBubble side={ChatSide.Outgoing}>
                  <ChatMessageText text={messageText} />
                </ChatBubble>
              }
              metadata={<MessageMetadata />}
            />
          </DialogPanel>
        </DialogPopup>
      </Dialog>
    </div>
  );
}
