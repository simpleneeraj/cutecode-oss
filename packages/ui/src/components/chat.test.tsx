import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";

import {
  ChatConversation,
  ChatDeliveryIndicator,
  ChatDeliveryStatus,
  ChatMessage,
  ChatSide,
  ChatTypingIndicator,
  useChatScroll,
} from "./chat";
import { slotsIn } from "./markup.test.helpers";

function ChatPreview() {
  const scroll = useChatScroll();
  return (
    <ChatConversation jumpLabel="Latest" label="Messages with Maya" scroll={scroll}>
      <ChatMessage author="Maya" side={ChatSide.Incoming}>
        Morning!
      </ChatMessage>
      <ChatMessage
        footer={<ChatDeliveryIndicator label="Read" status={ChatDeliveryStatus.Read} />}
        side={ChatSide.Outgoing}
      >
        Hi
      </ChatMessage>
      <ChatTypingIndicator label="Maya is typing…" />
    </ChatConversation>
  );
}

describe("Chat", () => {
  it("renders a log of messages with their parts", () => {
    const markup = renderToStaticMarkup(<ChatPreview />);
    expect(markup).toContain('role="log"');
    expect(slotsIn(markup)).toEqual(
      expect.arrayContaining([
        "chat-conversation",
        "chat-message",
        "chat-message-avatar",
        "chat-message-header",
        "chat-message-bubble",
        "chat-message-text",
        "chat-message-footer",
        "chat-delivery-indicator",
        "chat-typing-indicator",
        "loader-figure",
      ]),
    );
  });

  it("shows the author only on incoming messages", () => {
    const markup = renderToStaticMarkup(
      <ChatMessage author="Me" side={ChatSide.Outgoing}>
        Hi
      </ChatMessage>,
    );
    expect(markup).not.toContain("chat-message-header");
    expect(markup).toContain('data-side="outgoing"');
  });
});
