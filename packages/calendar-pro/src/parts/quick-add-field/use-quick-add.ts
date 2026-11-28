"use client";

import { dateOf } from "@cutecode/calendar/time";
import { QuickAddField, type EventDraft, type QuickAddContext, type QuickAddParser } from "@cutecode/calendar/types";
import { object, text as textSchema } from "@cutecode/calendar/validate";
import { useState } from "react";

import { loadQuickAddParser } from "../../quick-add/parse";
import { editedChipsOf, replaceSpan, type EditedChip } from "./fix";
import { hintOf } from "./hint";

enum ParserStatus {
  Idle = "idle",
  Loading = "loading",
  Ready = "ready",
  Failed = "failed",
}

type ParserState =
  | { status: ParserStatus.Idle }
  | { status: ParserStatus.Loading }
  | { status: ParserStatus.Ready; parse: QuickAddParser }
  | { status: ParserStatus.Failed };

export type QuickAddSetup = {
  context: QuickAddContext;
  onEventCreate: (draft: EventDraft) => void;
};

export const quickAddLimits = {
  text: 300,
};

const quickAddSchema = object({
  text: textSchema({ max: { length: quickAddLimits.text } }),
});

export function isTextValid(text: string): boolean {
  return quickAddSchema["~standard"].validate({ text }).issues === undefined;
}

function useQuickAddParser() {
  const [state, setState] = useState<ParserState>({ status: ParserStatus.Idle });
  const load = () => {
    const isStarted = state.status === ParserStatus.Loading || state.status === ParserStatus.Ready;
    if (isStarted) {
      return;
    }
    setState({ status: ParserStatus.Loading });
    loadQuickAddParser().then(
      (parse) => setState({ status: ParserStatus.Ready, parse }),
      () => setState({ status: ParserStatus.Failed }),
    );
  };
  return { state, load };
}

export function useQuickAdd({ context, onEventCreate }: QuickAddSetup) {
  const parser = useQuickAddParser();
  const [text, setText] = useState("");
  const [editingKey, setEditingKey] = useState<string | null>(null);
  const { settings } = context;
  const result = parser.state.status === ParserStatus.Ready ? parser.state.parse(text, context) : null;
  const chips = result === null ? [] : editedChipsOf(result, text, settings);
  const editing = chips.find((chip) => chip.key === editingKey) ?? null;
  const draft = result?.draft ?? null;
  const isTitled = result !== null && !result.missing.includes(QuickAddField.Title);
  const canCreate = draft !== null && isTitled && isTextValid(text);
  const create = () => {
    if (!canCreate) {
      return;
    }
    onEventCreate(draft);
    setText("");
    setEditingKey(null);
  };
  const fix = (chip: EditedChip, phrase: string) => {
    setText(replaceSpan(text, chip.span, phrase));
    setEditingKey(null);
  };
  const change = (value: string) => {
    setText(value);
    parser.load();
  };
  const toggle = (chip: EditedChip) => setEditingKey(chip.key === editingKey ? null : chip.key);
  return {
    text,
    result,
    chips,
    editing,
    hint: hintOf({ text, result, hasFailed: parser.state.status === ParserStatus.Failed, settings }),
    canCreate,
    today: dateOf(context.now, settings.timeZone),
    actions: { load: parser.load, change, create, fix, toggle, close: () => setEditingKey(null) },
  };
}
