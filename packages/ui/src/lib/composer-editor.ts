"use client";

import {
  type AriaAttributes,
  type ChangeEvent,
  createContext,
  type KeyboardEvent,
  type SyntheticEvent,
  useContext,
  useId,
  useState,
} from "react";
import { flushSync } from "react-dom";

import {
  ComposerKeyAction,
  getComposerQuery,
  insertComposerMention,
  matchesComposerQuery,
  readComposerKeyAction,
} from "./composer-query";

export type ComposerItemValue = {
  id: string;
  label: string;
};

export type ComposerMentions = {
  trigger: string;
  items: ComposerItemValue[];
};

export type ComposerEditorOptions = {
  defaultValue?: string;
  onSubmit: (text: string) => void;
  mentions?: ComposerMentions;
  disabled?: boolean;
};

function wrapIndex(index: number, length: number) {
  return (index + length) % length;
}

export function readComposerOptionId(listId: string, item: ComposerItemValue) {
  return `${listId}-${item.id}`;
}

function useComposerSuggestions(text: string, caret: number, mentions?: ComposerMentions) {
  const listId = useId();
  const [highlightedIndex, setHighlightedIndex] = useState(0);
  const [dismissedStart, setDismissedStart] = useState<number | null>(null);
  const query = mentions ? getComposerQuery(text, caret, mentions.trigger) : null;
  const matches = query ? (mentions?.items ?? []).filter((item) => matchesComposerQuery(item.label, query.text)) : [];
  const isSuggesting = matches.length > 0 && query?.start !== dismissedStart;
  const highlighted = matches.at(Math.min(highlightedIndex, matches.length - 1));

  return {
    listId,
    query,
    matches,
    highlighted,
    isSuggesting,
    move: (step: number) => setHighlightedIndex((index) => wrapIndex(index + step, matches.length)),
    sync: (value: string, nextCaret: number) => {
      const nextQuery = mentions ? getComposerQuery(value, nextCaret, mentions.trigger) : null;
      const isOtherQuery = nextQuery?.start !== dismissedStart;
      setHighlightedIndex(0);
      if (isOtherQuery) {
        setDismissedStart(null);
      }
    },
    dismiss: () => setDismissedStart(query?.start ?? null),
  };
}

type ComposerSuggestions = ReturnType<typeof useComposerSuggestions>;

function readInputAria(suggestions: ComposerSuggestions, mentions?: ComposerMentions) {
  const { listId, highlighted, isSuggesting } = suggestions;
  const autocomplete: AriaAttributes["aria-autocomplete"] = mentions ? "list" : undefined;
  return {
    "aria-autocomplete": autocomplete,
    "aria-controls": isSuggesting ? listId : undefined,
    "aria-activedescendant": isSuggesting && highlighted ? readComposerOptionId(listId, highlighted) : undefined,
  };
}

export function useComposerEditor({ defaultValue = "", onSubmit, mentions, disabled = false }: ComposerEditorOptions) {
  const [root, setRoot] = useState<HTMLFormElement | null>(null);
  const [input, setInput] = useState<HTMLTextAreaElement | null>(null);
  const [text, setText] = useState(defaultValue);
  const [caret, setCaret] = useState(defaultValue.length);
  const suggestions = useComposerSuggestions(text, caret, mentions);
  const canSubmit = !disabled && text.trim().length > 0;

  function updateText(element: HTMLTextAreaElement) {
    setText(element.value);
    setCaret(element.selectionStart);
    suggestions.sync(element.value, element.selectionStart);
  }

  function pick(item: ComposerItemValue) {
    if (!suggestions.query || !mentions || !input) {
      return;
    }
    const next = insertComposerMention(text, suggestions.query, `${mentions.trigger}${item.label}`);
    flushSync(() => {
      setText(next.text);
      setCaret(next.caret);
    });
    input.setSelectionRange(next.caret, next.caret);
    input.focus();
  }

  function submit() {
    if (!canSubmit) {
      return;
    }
    onSubmit(text.trim());
    setText("");
    setCaret(0);
    suggestions.sync("", 0);
  }

  function onKeyDown(event: KeyboardEvent<HTMLTextAreaElement>) {
    const { key, shiftKey, nativeEvent } = event;
    const keyEvent = { key, shiftKey, isComposing: nativeEvent.isComposing, keyCode: nativeEvent.keyCode };
    const action = readComposerKeyAction(keyEvent, suggestions.isSuggesting);
    if (action === ComposerKeyAction.None) {
      return;
    }
    event.preventDefault();
    const handlers: Record<ComposerKeyAction, () => void> = {
      [ComposerKeyAction.Submit]: submit,
      [ComposerKeyAction.Pick]: () => suggestions.highlighted && pick(suggestions.highlighted),
      [ComposerKeyAction.Next]: () => suggestions.move(1),
      [ComposerKeyAction.Previous]: () => suggestions.move(-1),
      [ComposerKeyAction.Dismiss]: suggestions.dismiss,
      [ComposerKeyAction.None]: () => undefined,
    };
    handlers[action]();
  }

  const inputProps = {
    value: text,
    disabled,
    onChange: (event: ChangeEvent<HTMLTextAreaElement>) => updateText(event.currentTarget),
    onSelect: (event: SyntheticEvent<HTMLTextAreaElement>) => setCaret(event.currentTarget.selectionStart),
    onKeyDown,
    ...readInputAria(suggestions, mentions),
  };

  return { ...suggestions, root, setRoot, setInput, canSubmit, disabled, inputProps, pick, submit };
}

export type ComposerEditor = ReturnType<typeof useComposerEditor>;

export const ComposerContext = createContext<ComposerEditor | null>(null);

export function useComposerContext() {
  const editor = useContext(ComposerContext);
  if (!editor) {
    throw new Error("Composer parts must be inside Composer.");
  }
  return editor;
}
