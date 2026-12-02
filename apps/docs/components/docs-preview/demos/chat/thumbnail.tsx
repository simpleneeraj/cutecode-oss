import { ChatBubble, ChatSide } from "@cutecode/ui/components/chat";
import { LoaderFigure, LoaderVariant } from "@cutecode/ui/components/loader";

export function ChatThumbnail() {
  return (
    <div className="flex w-48 flex-col gap-2">
      <ChatBubble side={ChatSide.Incoming}>Lunch at noon?</ChatBubble>
      <ChatBubble className="self-end" side={ChatSide.Outgoing}>
        Sounds good
      </ChatBubble>
      <ChatBubble side={ChatSide.Incoming}>
        <LoaderFigure variant={LoaderVariant.Typing} />
      </ChatBubble>
    </div>
  );
}
