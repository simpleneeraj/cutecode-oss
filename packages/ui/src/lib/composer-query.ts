export type ComposerQuery = {
  text: string;
  start: number;
  end: number;
};

export enum ComposerKeyAction {
  Submit = "submit",
  Pick = "pick",
  Next = "next",
  Previous = "previous",
  Dismiss = "dismiss",
  None = "none",
}

export type ComposerKey = {
  key: string;
  shiftKey: boolean;
  isComposing: boolean;
  keyCode: number;
};

const queryCharacters = /^[\p{L}\p{M}\p{N}_.’'+-]*$/u;

const suggestionKeys: Record<string, ComposerKeyAction> = {
  ArrowDown: ComposerKeyAction.Next,
  ArrowUp: ComposerKeyAction.Previous,
  Enter: ComposerKeyAction.Pick,
  Tab: ComposerKeyAction.Pick,
  Escape: ComposerKeyAction.Dismiss,
};

const imeProcessKeyCode = 229;

export function getComposerQuery(text: string, caret: number, trigger: string): ComposerQuery | null {
  const isBeforeTrigger = caret < trigger.length;
  if (isBeforeTrigger) {
    return null;
  }
  const start = text.lastIndexOf(trigger, caret - trigger.length);
  if (start < 0) {
    return null;
  }
  const isWordStart = start === 0 || /\s/u.test(text.charAt(start - 1));
  const typed = text.slice(start + trigger.length, caret);
  const isQuery = isWordStart && queryCharacters.test(typed);
  if (!isQuery) {
    return null;
  }
  const rest = /^[\p{L}\p{M}\p{N}_.’'+-]*/u.exec(text.slice(caret))?.[0] ?? "";
  return { text: typed + rest, start, end: caret + rest.length };
}

export function insertComposerMention(text: string, query: ComposerQuery, mention: string) {
  const inserted = `${mention} `;
  const after = text.slice(query.end).replace(/^ /u, "");
  return { text: text.slice(0, query.start) + inserted + after, caret: query.start + inserted.length };
}

export function matchesComposerQuery(label: string, query: string) {
  const normalize = (value: string) => value.normalize("NFD").replace(/\p{M}/gu, "").toLocaleLowerCase();
  return normalize(label).includes(normalize(query));
}

export function readComposerKeyAction(event: ComposerKey, isSuggesting: boolean) {
  const isComposing = event.isComposing || event.keyCode === imeProcessKeyCode;
  if (isComposing) {
    return ComposerKeyAction.None;
  }
  const suggestionAction = suggestionKeys[event.key];
  if (isSuggesting && suggestionAction) {
    return suggestionAction;
  }
  const isPlainEnter = event.key === "Enter" && !event.shiftKey;
  return isPlainEnter ? ComposerKeyAction.Submit : ComposerKeyAction.None;
}
