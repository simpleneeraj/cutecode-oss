"use client";

import { mergeProps } from "@base-ui/react/merge-props";
import { ScrollArea as ScrollAreaPrimitive } from "@base-ui/react/scroll-area";
import { Toolbar as ToolbarPrimitive } from "@base-ui/react/toolbar";
import { useRender } from "@base-ui/react/use-render";
import { AltArrowDownIcon } from "@solar-icons/react/linear/alt-arrow-down";
import { AltArrowUpIcon } from "@solar-icons/react/linear/alt-arrow-up";
import { ArrowDownIcon } from "@solar-icons/react/linear/arrow-down";
import { CheckIcon } from "@solar-icons/react/linear/check";
import { CheckReadIcon } from "@solar-icons/react/linear/check-read";
import { ClockCircleIcon } from "@solar-icons/react/linear/clock-circle";
import { CloseIcon } from "@solar-icons/react/linear/close";
import { DangerCircleIcon } from "@solar-icons/react/linear/danger-circle";
import { ReplyIcon } from "@solar-icons/react/linear/reply";
import { SmileCircleIcon } from "@solar-icons/react/linear/smile-circle";
import { AnimatePresence, motion, type Transition, useReducedMotion } from "motion/react";
import { Fragment, useState } from "react";
import type * as React from "react";

import { type ChatScroll, useChatScroll } from "../lib/chat-scroll";
import { splitChatMessagePreview } from "../lib/chat-preview";
import { cn } from "../lib/cn";
import { Button } from "./button";
import { Collapsible, CollapsiblePanel, CollapsibleTrigger } from "./collapsible";
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "./empty";
import { LoaderFigure, LoaderVariant } from "./loader";
import { Popover, PopoverPopup, PopoverTrigger } from "./popover";
import { ScrollBar } from "./scroll-area";
import { Skeleton } from "./skeleton";
import { Toggle } from "./toggle";
import { Tooltip, TooltipPopup, TooltipTrigger } from "./tooltip";

enum ChatSide {
  Incoming = "incoming",
  Outgoing = "outgoing",
}

enum ChatDeliveryStatus {
  Sending = "sending",
  Sent = "sent",
  Delivered = "delivered",
  Read = "read",
  Failed = "failed",
}

const chatClassNames = {
  bubble: {
    [ChatSide.Incoming]: "bg-secondary text-secondary-foreground origin-bottom-left rtl:origin-bottom-right",
    [ChatSide.Outgoing]: "bg-primary text-primary-foreground origin-bottom-right rtl:origin-bottom-left",
  },
  text: "m-0 text-density-body break-words whitespace-pre-wrap",
  meta: "text-density-caption text-muted-foreground",
  iconButton: "rounded-full",
};

const deliveryIcons = {
  [ChatDeliveryStatus.Sending]: ClockCircleIcon,
  [ChatDeliveryStatus.Sent]: CheckIcon,
  [ChatDeliveryStatus.Delivered]: CheckReadIcon,
  [ChatDeliveryStatus.Read]: CheckReadIcon,
  [ChatDeliveryStatus.Failed]: DangerCircleIcon,
};

const deliveryClassNames = {
  [ChatDeliveryStatus.Sending]: "",
  [ChatDeliveryStatus.Sent]: "",
  [ChatDeliveryStatus.Delivered]: "",
  [ChatDeliveryStatus.Read]: "text-brand-ink",
  [ChatDeliveryStatus.Failed]: "text-destructive-foreground",
};

const chatMotion = {
  pop: { type: "spring", duration: 0.35, bounce: 0.45 } satisfies Transition,
  reveal: { duration: 0.2, ease: [0.22, 1, 0.36, 1] } satisfies Transition,
  still: { duration: 0 } satisfies Transition,
};

const mentionPattern = /(@[\p{L}\p{N}_.-]+)/u;

function useChatTransition(transition: Transition) {
  const isReducedMotion = useReducedMotion() ?? false;
  return isReducedMotion ? chatMotion.still : transition;
}

type ChatConversationProps = React.ComponentProps<"div"> & {
  scroll: ChatScroll;
  label: string;
  jumpLabel: string;
};

function ChatConversation({ scroll, label, jumpLabel, className, children, ...props }: ChatConversationProps) {
  const { attachViewport, isJumpVisible, onScroll, scrollToLatest } = scroll;
  const transition = useChatTransition(chatMotion.reveal);

  return (
    <div className={cn("relative isolate flex min-h-0 flex-1 flex-col", className)} data-slot="chat-conversation" {...props}>
      <ScrollAreaPrimitive.Root className="size-full min-h-0">
        <ScrollAreaPrimitive.Viewport
          aria-label={label}
          className="h-full rounded-inherit outline-none focus-visible:inset-ring-2 focus-visible:inset-ring-ring data-has-overflow-y:overscroll-y-contain"
          data-slot="chat-conversation-viewport"
          onScroll={onScroll}
          ref={attachViewport}
          role="log"
        >
          <ScrollAreaPrimitive.Content className="flex min-w-0 flex-col gap-3 p-4" data-slot="chat-conversation-content">
            {children}
          </ScrollAreaPrimitive.Content>
        </ScrollAreaPrimitive.Viewport>
        <ScrollBar orientation="vertical" />
      </ScrollAreaPrimitive.Root>
      <AnimatePresence>
        {isJumpVisible && (
          <motion.div
            animate={{ opacity: 1, y: 0 }}
            className="pointer-events-none absolute inset-x-0 bottom-3 z-30 flex justify-center"
            exit={{ opacity: 0, y: 8 }}
            initial={{ opacity: 0, y: 8 }}
            key="jump"
            transition={transition}
          >
            <ChatJumpToLatestButton onClick={scrollToLatest}>{jumpLabel}</ChatJumpToLatestButton>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function ChatJumpToLatestButton({ className, children, ...props }: Omit<React.ComponentProps<typeof Button>, "size">) {
  return (
    <Button
      className={cn("pointer-events-auto rounded-full", className)}
      data-slot="chat-jump-to-latest"
      size="xs"
      variant="outline"
      {...props}
    >
      <ArrowDownIcon aria-hidden="true" />
      {children}
    </Button>
  );
}

type ChatMessageLayoutProps = useRender.ComponentProps<"article"> & {
  side?: ChatSide;
};

function ChatMessageLayout({ side = ChatSide.Incoming, className, render, ...props }: ChatMessageLayoutProps) {
  const defaultProps = {
    className: cn("relative flex min-w-0 items-end gap-2", side === ChatSide.Outgoing && "justify-end", className),
    "data-side": side,
    "data-slot": "chat-message",
  };

  return useRender({
    defaultTagName: "article",
    props: mergeProps<"article">(defaultProps, props),
    render,
  });
}

function ChatMessageAvatar({ className, ...props }: React.ComponentProps<"div">) {
  return <div className={cn("flex w-8 shrink-0", className)} data-slot="chat-message-avatar" {...props} />;
}

function ChatMessageContent({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      className={cn("flex max-w-5/6 min-w-0 flex-col items-start gap-1 in-data-[side=outgoing]:items-end", className)}
      data-slot="chat-message-content"
      {...props}
    />
  );
}

function ChatMessageHeader({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      className={cn("px-1 font-medium", chatClassNames.meta, className)}
      data-slot="chat-message-header"
      {...props}
    />
  );
}

function ChatMessageFooter({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      className={cn("flex items-center gap-1.5 px-1 [&_svg:not([class*='size-'])]:size-3.5", chatClassNames.meta, className)}
      data-slot="chat-message-footer"
      {...props}
    />
  );
}

type ChatBubbleProps = useRender.ComponentProps<"div"> & {
  side?: ChatSide;
};

function ChatBubble({ side = ChatSide.Incoming, className, render, ...props }: ChatBubbleProps) {
  const defaultProps = {
    className: cn(
      "relative flex w-fit max-w-full min-w-0 flex-col gap-2 rounded-density-surface px-3.5 py-2",
      chatClassNames.bubble[side],
      className,
    ),
    "data-side": side,
    "data-slot": "chat-bubble",
  };

  return useRender({
    defaultTagName: "div",
    props: mergeProps<"div">(defaultProps, props),
    render,
  });
}

type ChatMessageBubbleProps = Omit<ChatBubbleProps, "render"> & {
  isNew?: boolean;
};

function ChatMessageBubble({ isNew = false, ...props }: ChatMessageBubbleProps) {
  const isReducedMotion = useReducedMotion() ?? false;
  const shouldPop = isNew && !isReducedMotion;

  return (
    <ChatBubble
      data-slot="chat-message-bubble"
      render={<motion.div animate={{ scale: 1 }} initial={shouldPop ? { scale: 0.92 } : false} transition={chatMotion.pop} />}
      {...props}
    />
  );
}

function ChatBubbleReactions({ className, ...props }: React.ComponentProps<"div">) {
  return <div className={cn("flex flex-wrap gap-1 px-0.5", className)} data-slot="chat-bubble-reactions" {...props} />;
}

function renderMentionPart(part: string, index: number, parts: string[], names: Set<string>) {
  const previous = parts[index - 1] ?? "";
  const startsWord = index === 0 || previous === "" || /\s$/u.test(previous);
  const mention = part.replace(/[.-]+$/u, "");
  const isMention = startsWord && names.has(mention);
  if (!isMention) {
    return part;
  }
  return (
    <span key={`${index}-${part}`}>
      <span className="font-medium" data-slot="chat-message-mention">
        {mention}
      </span>
      {part.slice(mention.length)}
    </span>
  );
}

type ChatMessageTextProps = Omit<React.ComponentProps<"p">, "children"> & {
  text: string;
  mentions?: string[];
};

function ChatMessageText({ text, mentions = [], className, ...props }: ChatMessageTextProps) {
  const names = new Set(mentions.map((name) => `@${name}`));
  const parts = text.split(mentionPattern);

  return (
    <p className={cn(chatClassNames.text, className)} data-slot="chat-message-text" {...props}>
      {parts.map((part, index) => renderMentionPart(part, index, parts, names))}
    </p>
  );
}

type ChatMessageProps = Omit<ChatMessageLayoutProps, "children" | "render"> & {
  author?: React.ReactNode;
  avatar?: React.ReactNode;
  footer?: React.ReactNode;
  children: React.ReactNode;
};

function ChatMessage({ side = ChatSide.Incoming, author, avatar, footer, children, ...props }: ChatMessageProps) {
  const isIncoming = side === ChatSide.Incoming;
  const body = typeof children === "string" ? <ChatMessageText text={children} /> : children;

  return (
    <ChatMessageLayout side={side} {...props}>
      {isIncoming && <ChatMessageAvatar>{avatar}</ChatMessageAvatar>}
      <ChatMessageContent>
        {isIncoming && author && <ChatMessageHeader>{author}</ChatMessageHeader>}
        <ChatMessageBubble side={side}>{body}</ChatMessageBubble>
        {footer && <ChatMessageFooter>{footer}</ChatMessageFooter>}
      </ChatMessageContent>
    </ChatMessageLayout>
  );
}

type ChatCollapsibleMessageProps = {
  text: string;
  showMoreLabel?: string;
  showLessLabel?: string;
  maxPreviewLength?: number;
  className?: string;
};

function ChatCollapsibleMessage({
  text,
  showMoreLabel = "Show more",
  showLessLabel = "Show less",
  maxPreviewLength,
  className,
}: ChatCollapsibleMessageProps) {
  const [isOpen, setOpen] = useState(false);
  const { preview, remainder } = splitChatMessagePreview(text, maxPreviewLength);
  const ToggleIcon = isOpen ? AltArrowUpIcon : AltArrowDownIcon;

  if (!remainder) {
    return <ChatMessageText className={className} text={text} />;
  }

  return (
    <Collapsible
      className={cn("flex min-w-0 flex-col gap-2", className)}
      data-slot="chat-collapsible-message"
      onOpenChange={setOpen}
      open={isOpen}
    >
      <div className="grid">
        <div aria-hidden={isOpen || undefined} className={cn("col-start-1 row-start-1 mask-b-from-50%", isOpen && "invisible")}>
          <ChatMessageText text={preview} />
        </div>
        <CollapsiblePanel className="col-start-1 row-start-1 min-w-0">
          <ChatMessageText className={cn(!isOpen && "invisible")} text={text} />
        </CollapsiblePanel>
      </div>
      <CollapsibleTrigger className="flex w-fit items-center gap-1 rounded-chip text-density-caption font-medium opacity-80 outline-none hover:opacity-100 focus-visible:shadow-focus">
        {isOpen ? showLessLabel : showMoreLabel}
        <ToggleIcon aria-hidden="true" className="size-3.5" />
      </CollapsibleTrigger>
    </Collapsible>
  );
}

type ChatReplyReferenceProps = Omit<React.ComponentProps<"button">, "children"> & {
  author: string;
  preview: string;
};

function ChatReplyReference({ author, preview, className, ...props }: ChatReplyReferenceProps) {
  return (
    <button
      className={cn(
        "flex min-w-0 items-start gap-1.5 rounded-chip text-start text-density-caption opacity-80 outline-none hover:opacity-100 focus-visible:shadow-focus",
        className,
      )}
      data-slot="chat-reply-reference"
      type="button"
      {...props}
    >
      <ReplyIcon aria-hidden="true" className="mt-0.5 size-3.5 shrink-0" />
      <span className="flex min-w-0 flex-col gap-0.5">
        <span className="font-medium">{author}</span>
        <span className="line-clamp-2">{preview}</span>
      </span>
    </button>
  );
}

type ChatReplyPreviewProps = {
  author: string;
  preview: string;
  onCancel: () => void;
  label?: string;
  cancelLabel?: string;
};

function ChatReplyPreview({
  author,
  preview,
  onCancel,
  label = "Replying to",
  cancelLabel = "Cancel reply",
}: ChatReplyPreviewProps) {
  return (
    <div
      className="flex min-w-0 items-start gap-2 rounded-density-control-inner bg-muted py-1.5 ps-3 pe-1.5"
      data-slot="chat-reply-preview"
    >
      <ReplyIcon aria-hidden="true" className="mt-1 size-4 shrink-0 text-muted-foreground" />
      <div className="flex min-w-0 flex-1 flex-col">
        <span className={chatClassNames.meta}>
          {label} <span className="font-medium text-foreground">{author}</span>
        </span>
        <span className="truncate text-density-footnote">{preview}</span>
      </div>
      <Button aria-label={cancelLabel} className={chatClassNames.iconButton} onClick={onCancel} size="icon-xs" variant="ghost">
        <CloseIcon aria-hidden="true" />
      </Button>
    </div>
  );
}

type ChatMessageActionToolbarProps = ToolbarPrimitive.Root.Props & {
  label: string;
};

function ChatMessageActionToolbar({ label, className, ...props }: ChatMessageActionToolbarProps) {
  return (
    <ToolbarPrimitive.Root
      aria-label={label}
      className={cn(
        "flex shrink-0 items-center gap-0.5 self-center rounded-full bg-card p-0.5 edge shadow-rest opacity-0 transition-opacity in-[[data-slot=chat-message]:hover]:opacity-100 has-focus-visible:opacity-100 has-data-popup-open:opacity-100 pointer-coarse:opacity-100 motion-reduce:transition-none",
        className,
      )}
      data-slot="chat-message-action-toolbar"
      {...props}
    />
  );
}

type ChatMessageActionProps = {
  label: string;
  onClick: () => void;
  children: React.ReactNode;
};

function ChatMessageAction({ label, onClick, children }: ChatMessageActionProps) {
  return (
    <Tooltip>
      <TooltipTrigger
        render={
          <ToolbarPrimitive.Button
            data-slot="chat-message-action"
            render={
              <Button aria-label={label} className={chatClassNames.iconButton} onClick={onClick} size="icon-xs" variant="ghost" />
            }
          />
        }
      >
        {children}
      </TooltipTrigger>
      <TooltipPopup>{label}</TooltipPopup>
    </Tooltip>
  );
}

type ChatReaction = {
  emoji: string;
  label: string;
};

type ChatReactionPickerProps = {
  options: ChatReaction[];
  selected: string[];
  label: string;
  onSelect: (emoji: string) => void;
};

function ChatReactionPicker({ options, selected, label, onSelect }: ChatReactionPickerProps) {
  const [isOpen, setOpen] = useState(false);

  function select(emoji: string) {
    onSelect(emoji);
    setOpen(false);
  }

  return (
    <Popover onOpenChange={setOpen} open={isOpen}>
      <PopoverTrigger
        data-slot="chat-reaction-picker"
        render={<Button aria-label={label} className={chatClassNames.iconButton} size="icon-xs" variant="ghost" />}
      >
        <SmileCircleIcon aria-hidden="true" />
      </PopoverTrigger>
      <PopoverPopup aria-label={label} side="top">
        <div className="flex gap-1">
          {options.map((option) => (
            <Button
              aria-label={option.label}
              aria-pressed={selected.includes(option.emoji)}
              className={cn(chatClassNames.iconButton, "aria-pressed:bg-brand-soft")}
              key={option.emoji}
              onClick={() => select(option.emoji)}
              size="icon"
              variant="ghost"
            >
              <span aria-hidden="true" className="text-lg leading-none">
                {option.emoji}
              </span>
            </Button>
          ))}
        </div>
      </PopoverPopup>
    </Popover>
  );
}

type ChatReactionChipProps = {
  emoji: string;
  count: number;
  pressed: boolean;
  label: string;
  onPressedChange: (pressed: boolean) => void;
};

function ChatReactionChip({ emoji, count, pressed, label, onPressedChange }: ChatReactionChipProps) {
  const isReducedMotion = useReducedMotion() ?? false;
  const shouldPop = pressed && !isReducedMotion;

  return (
    <Toggle
      aria-label={label}
      className="h-7 min-w-0 gap-1 rounded-full px-2 text-density-caption data-pressed:inset-ring data-pressed:inset-ring-brand"
      data-slot="chat-reaction-chip"
      onPressedChange={onPressedChange}
      pressed={pressed}
      size="sm"
      variant="outline"
    >
      <motion.span
        animate={{ scale: 1, rotate: 0 }}
        aria-hidden="true"
        className="inline-flex"
        initial={shouldPop ? { scale: 1.55, rotate: -12 } : false}
        key={pressed ? "pressed" : "rest"}
        transition={chatMotion.pop}
      >
        {emoji}
      </motion.span>
      <span className="tabular-nums">{count}</span>
    </Toggle>
  );
}

function ChatDatePill({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      className={cn(
        "pointer-events-none sticky top-2 z-20 mx-auto flex h-6 w-fit items-center rounded-full glass edge px-2.5 text-density-caption font-medium text-foreground",
        className,
      )}
      data-slot="chat-date-pill"
      {...props}
    />
  );
}

function ChatUnreadDivider({ className, children, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      className={cn("my-2 flex items-center gap-3 text-density-caption font-medium text-brand-ink", className)}
      data-slot="chat-unread-divider"
      {...props}
    >
      <span aria-hidden="true" className="h-px flex-1 bg-border" />
      {children}
      <span aria-hidden="true" className="h-px flex-1 bg-border" />
    </div>
  );
}

type ChatTypingIndicatorProps = {
  label: string;
  visible?: boolean;
  className?: string;
};

function ChatTypingIndicator({ label, visible = true, className }: ChatTypingIndicatorProps) {
  const transition = useChatTransition(chatMotion.reveal);

  return (
    <AnimatePresence initial={false}>
      {visible && (
        <motion.div
          animate={{ height: "auto", opacity: 1 }}
          className="overflow-hidden"
          exit={{ height: 0, opacity: 0 }}
          initial={{ height: 0, opacity: 0 }}
          key="typing"
          transition={transition}
        >
          <div className={cn("flex items-center gap-2.5 py-1", className)} data-slot="chat-typing-indicator" role="status">
            <span className="flex items-center rounded-density-surface bg-secondary px-3 py-3">
              <LoaderFigure variant={LoaderVariant.Typing} />
            </span>
            <span className={chatClassNames.meta}>{label}</span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

type ChatDeliveryIndicatorProps = {
  status: ChatDeliveryStatus;
  label: string;
};

function ChatDeliveryIndicator({ status, label }: ChatDeliveryIndicatorProps) {
  const StatusIcon = deliveryIcons[status];

  return (
    <span aria-label={label} className="inline-flex" data-slot="chat-delivery-indicator" data-status={status} role="img" title={label}>
      <StatusIcon aria-hidden="true" className={cn("size-3.5", deliveryClassNames[status])} />
    </span>
  );
}

type ChatMember = {
  id: string;
  name: React.ReactNode;
  avatar?: React.ReactNode;
  badges?: React.ReactNode;
  action?: React.ReactNode;
  isDimmed?: boolean;
};

type ChatMemberListProps = React.ComponentProps<"ul"> & {
  members: ChatMember[];
};

function ChatMemberList({ members, className, ...props }: ChatMemberListProps) {
  return (
    <ul className={cn("m-0 flex list-none flex-col gap-2 p-0", className)} data-slot="chat-member-list" {...props}>
      {members.map((member) => (
        <li className="flex min-w-0 items-center gap-3" key={member.id}>
          {member.avatar}
          <div className="flex min-w-0 flex-1 flex-wrap items-center gap-x-1.5 gap-y-1">
            <span className={cn("truncate text-density-body", member.isDimmed ? "text-muted-foreground" : "font-medium")}>
              {member.name}
            </span>
            {member.badges}
          </div>
          {member.action}
        </li>
      ))}
    </ul>
  );
}

type ChatMemberSectionProps = ChatMemberListProps & {
  label: string;
  heading?: React.ReactNode;
};

function ChatMemberSection({ label, heading, members, ...props }: ChatMemberSectionProps) {
  const hasMembers = members.length > 0;
  if (!hasMembers) {
    return null;
  }

  return (
    <section aria-label={label} className="flex flex-col gap-3" data-slot="chat-member-section">
      {heading && (
        <h3 className={cn("m-0 flex items-center gap-2 font-medium [&_svg]:size-3.5", chatClassNames.meta)}>{heading}</h3>
      )}
      <ChatMemberList members={members} {...props} />
    </section>
  );
}

type ChatMessageInfoGroup = {
  id: string;
  label: string;
  icon?: React.ReactNode;
  members: ChatMember[];
};

type ChatMessageInfoProps = {
  message: React.ReactNode;
  metadata: React.ReactNode;
  groups: ChatMessageInfoGroup[];
};

function ChatMessageInfo({ message, metadata, groups }: ChatMessageInfoProps) {
  return (
    <div className="flex flex-col gap-6" data-slot="chat-message-info">
      <div className="flex flex-col items-end gap-1">
        <div className="w-fit max-w-5/6 min-w-0">{message}</div>
        <ChatMessageFooter>{metadata}</ChatMessageFooter>
      </div>
      {groups.map((group) => (
        <ChatMemberSection
          heading={
            <Fragment>
              {group.icon}
              {group.label}
            </Fragment>
          }
          key={group.id}
          label={group.label}
          members={group.members}
        />
      ))}
    </div>
  );
}

type ChatEmptyStateProps = {
  title: React.ReactNode;
  description: React.ReactNode;
  icon: React.ReactNode;
  children?: React.ReactNode;
};

function ChatEmptyState({ title, description, icon, children }: ChatEmptyStateProps) {
  return (
    <Empty className="min-h-64" data-slot="chat-empty-state" role="status">
      <EmptyHeader>
        <EmptyMedia variant="icon">{icon}</EmptyMedia>
        <EmptyTitle>{title}</EmptyTitle>
        <EmptyDescription>{description}</EmptyDescription>
      </EmptyHeader>
      {children && <EmptyContent>{children}</EmptyContent>}
    </Empty>
  );
}

const loadingRows = [
  { id: "first", side: ChatSide.Incoming, width: "w-48" },
  { id: "second", side: ChatSide.Outgoing, width: "w-40" },
  { id: "third", side: ChatSide.Incoming, width: "w-56" },
  { id: "fourth", side: ChatSide.Outgoing, width: "w-32" },
];

function ChatLoadingState({ label }: { label: string }) {
  return (
    <div className="flex flex-col gap-4 py-2" data-slot="chat-loading-state" role="status">
      <span className="sr-only">{label}</span>
      {loadingRows.map((row) => (
        <ChatMessageLayout aria-hidden="true" key={row.id} side={row.side}>
          {row.side === ChatSide.Incoming && (
            <ChatMessageAvatar>
              <Skeleton className="size-8 rounded-full" />
            </ChatMessageAvatar>
          )}
          <ChatMessageContent>
            <Skeleton className={cn("h-10 max-w-full rounded-density-surface", row.width)} />
            <Skeleton className="mx-1 h-2 w-10" />
          </ChatMessageContent>
        </ChatMessageLayout>
      ))}
    </div>
  );
}

type ChatStatusBarProps = {
  title: React.ReactNode;
  description: React.ReactNode;
  action?: React.ReactNode;
};

function ChatStatusBar({ title, description, action }: ChatStatusBarProps) {
  return (
    <div
      className="flex shrink-0 items-center justify-between gap-3 border-y border-border bg-muted px-4 py-2.5"
      data-slot="chat-status-bar"
      role="status"
    >
      <div className="flex min-w-0 flex-col gap-0.5">
        <p className="m-0 text-density-footnote font-medium">{title}</p>
        <p className={cn("m-0", chatClassNames.meta)}>{description}</p>
      </div>
      {action}
    </div>
  );
}

export {
  ChatSide,
  ChatDeliveryStatus,
  ChatConversation,
  ChatJumpToLatestButton,
  ChatMessage,
  ChatMessageLayout,
  ChatMessageAvatar,
  ChatMessageContent,
  ChatMessageHeader,
  ChatMessageFooter,
  ChatBubble,
  ChatMessageBubble,
  ChatBubbleReactions,
  ChatMessageText,
  ChatCollapsibleMessage,
  ChatReplyReference,
  ChatReplyPreview,
  ChatMessageActionToolbar,
  ChatMessageAction,
  ChatReactionPicker,
  ChatReactionChip,
  ChatDatePill,
  ChatUnreadDivider,
  ChatTypingIndicator,
  ChatDeliveryIndicator,
  ChatMemberList,
  ChatMemberSection,
  ChatMessageInfo,
  ChatEmptyState,
  ChatLoadingState,
  ChatStatusBar,
  useChatScroll,
  type ChatMember,
  type ChatReaction,
  type ChatMessageProps,
};
