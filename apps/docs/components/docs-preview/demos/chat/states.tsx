import { Button } from "@cutecode/ui/components/button";
import { ChatEmptyState, ChatLoadingState, ChatStatusBar } from "@cutecode/ui/components/chat";
import { ChatRoundDotsIcon } from "@solar-icons/react/linear/chat-round-dots";

export function ChatStates() {
  return (
    <div className="grid w-full max-w-3xl gap-4 sm:grid-cols-2">
      <div className="flex flex-col overflow-hidden rounded-density-overlay edge bg-card">
        <ChatEmptyState
          description="Say hello to start the conversation."
          icon={<ChatRoundDotsIcon aria-hidden="true" />}
          title="No messages yet"
        >
          <Button size="sm" variant="gray">
            Wave hello
          </Button>
        </ChatEmptyState>
      </div>
      <div className="flex flex-col overflow-hidden rounded-density-overlay edge bg-card">
        <ChatStatusBar
          action={
            <Button size="xs" variant="outline">
              Retry
            </Button>
          }
          description="Messages send when you’re back online."
          title="You’re offline"
        />
        <div className="px-4">
          <ChatLoadingState label="Loading messages…" />
        </div>
      </div>
    </div>
  );
}
