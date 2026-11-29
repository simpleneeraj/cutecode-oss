"use client";

import { dateOf } from "@cutecode/calendar/time";
import { QuickAddField, type EventDraft, type QuickAddContext, type QuickAddParser } from "@cutecode/calendar/types";
import { object, text as textSchema } from "@cutecode/calendar/validate";
import { useState } from "react";

import { loadQuickAddParser } from "../../quick-add/parse";
import { editedChipsOf, replaceSpan, type EditedChip } from "./fix";
import { hintOf, quickAddLimits } from "./hint";

enum ParserStatus {
  Idle = "idle",
  Loading = "loading",
  Ready = "ready",
  Failed = "failed",
}

enum SaveStatus {
  Idle = "idle",
  Saving = "saving",
  Failed = "failed",
}

type ParserState =
  | { status: ParserStatus.Idle }
  | { status: ParserStatus.Loading }
  | { status: ParserStatus.Ready; parse: QuickAddParser }
  | { status: ParserStatus.Failed };

export type QuickAddSetup = {
  context: QuickAddContext;
  onEventCreate: (draft: EventDraft) => Promise<void> | void;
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

type CreateInput = {
  onEventCreate: QuickAddSetup["onEventCreate"];
  draft: EventDraft | null;
  isReady: boolean;
  onSaved: () => void;
};

function useCreate({ onEventCreate, draft, isReady, onSaved }: CreateInput) {
  const [status, setStatus] = useState(SaveStatus.Idle);
  const [reminders, setReminders] = useState(0);
  const canCreate = isReady && draft !== null && status !== SaveStatus.Saving;
  const create = async () => {
    if (!canCreate) {
      return;
    }
    setStatus(SaveStatus.Saving);
    try {
      await onEventCreate(draft);
      onSaved();
      setStatus(SaveStatus.Idle);
    } catch {
      setStatus(SaveStatus.Failed);
    }
  };
  const press = (key: string) => {
    const isBlockedEnter = key === "Enter" && !canCreate;
    if (isBlockedEnter) {
      setReminders((count) => count + 1);
    }
  };
  return { status, reminders, canCreate, create, press, reset: () => setStatus(SaveStatus.Idle) };
}

export function useQuickAdd({ context, onEventCreate }: QuickAddSetup) {
  const parser = useQuickAddParser();
  const [text, setText] = useState("");
  const [editingKey, setEditingKey] = useState<string | null>(null);
  const { settings } = context;
  const result = parser.state.status === ParserStatus.Ready ? parser.state.parse(text, context) : null;
  const chips = result === null ? [] : editedChipsOf(result, text, settings);
  const editing = chips.find((chip) => chip.key === editingKey) ?? null;
  const isTitled = result !== null && !result.missing.includes(QuickAddField.Title);
  const clear = () => {
    setText("");
    setEditingKey(null);
  };
  const saving = useCreate({ onEventCreate, draft: result?.draft ?? null, isReady: isTitled && isTextValid(text), onSaved: clear });
  const fix = (chip: EditedChip, phrase: string) => {
    setText(replaceSpan(text, chip.span, phrase));
    setEditingKey(null);
  };
  const change = (value: string) => {
    setText(value);
    saving.reset();
    parser.load();
  };
  const toggle = (chip: EditedChip) => setEditingKey(chip.key === editingKey ? null : chip.key);
  const hasFailed = parser.state.status === ParserStatus.Failed;
  return {
    text,
    result,
    chips,
    editing,
    hint: hintOf({ text, result, hasFailed, hasSaveFailed: saving.status === SaveStatus.Failed, settings }),
    reminders: saving.reminders,
    canCreate: saving.canCreate,
    today: dateOf(context.now, settings.timeZone),
    actions: { load: parser.load, change, create: saving.create, press: saving.press, fix, toggle, close: () => setEditingKey(null) },
  };
}
