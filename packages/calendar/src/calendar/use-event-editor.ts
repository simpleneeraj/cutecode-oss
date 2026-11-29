import { useState, type ComponentType } from "react";

import {
  QuickEventMode,
  type QuickEventActions,
  type QuickEventContext,
  type QuickEventTarget,
  type RepeatSlot,
} from "../parts/quick-event/target";
import type { RuleText } from "../plugins/types";
import { ChangeScope, ChangeSource, type EventOccurrence } from "../types";
import { closedEditor, editorDraftOf, editorModeOf, fromQuickDraft, newEventOf, timedForScope, type EditorState } from "./editor";
import { dataOfEvent, occurrenceOutput, type EventLookup } from "./lookup";
import { normalizeEvent, type NormalizeContext } from "./normalize-event";
import { OptimisticKind, type OptimisticEdit } from "./optimistic-changes";
import type { CalendarEventChange, CalendarProps, EventEditorDraft, EventEditorProps } from "./props";
import { randomId } from "./random-id";

export enum EditorKind {
  None = "none",
  BuiltIn = "builtIn",
  Custom = "custom",
}

export type TrackChange = (edit: OptimisticEdit, saving: Promise<unknown>) => void;

export type EditorSetup = {
  props: CalendarProps;
  lookup: EventLookup;
  context: QuickEventContext;
  track: TrackChange;
  refuse: (title: string) => void;
  normalize: NormalizeContext;
  formatRule?: RuleText["format"];
};

export type BuiltInEditorBinding = {
  state: EditorState;
  context: QuickEventContext;
  actions: QuickEventActions;
  onClose: () => void;
  repeat?: RepeatSlot;
};

export type EditorBinding =
  | { kind: EditorKind.None }
  | { kind: EditorKind.BuiltIn; builtIn: BuiltInEditorBinding }
  | { kind: EditorKind.Custom; Editor: ComponentType<EventEditorProps>; editorProps: EventEditorProps };

export type EventEditor = {
  state: EditorState;
  open: (target: QuickEventTarget) => void;
  close: () => void;
};

export function attempt(save: () => unknown): unknown {
  try {
    return save();
  } catch (error) {
    return Promise.reject(error);
  }
}

export function useEventEditor(): EventEditor {
  const [state, setState] = useState(closedEditor);
  const open = (target: QuickEventTarget) => setState({ isOpen: true, target });
  const close = () => setState((current) => ({ ...current, isOpen: false }));
  return { state, open, close };
}

export function deleteEvent(setup: EditorSetup, occurrence: EventOccurrence, scope: ChangeScope) {
  setup.props.onEventDelete?.({ ...occurrenceOutput(occurrence, setup.lookup), scope });
}

function createEvent(setup: EditorSetup, event: EventEditorDraft) {
  const { onEventCreate } = setup.props;
  if (onEventCreate === undefined) {
    return;
  }
  const input = { ...event, id: randomId(), editable: false };
  const shown = normalizeEvent(input, setup.normalize);
  const saving = Promise.resolve(attempt(() => onEventCreate(newEventOf(event))));
  setup.track({ kind: OptimisticKind.Create, event: shown, input }, saving);
}

function changeEvent(setup: EditorSetup, change: CalendarEventChange) {
  const { onEventChange } = setup.props;
  if (onEventChange === undefined) {
    return;
  }
  const isRepeating = change.previous.rrule !== undefined;
  if (isRepeating) {
    Promise.resolve(attempt(() => onEventChange(change))).catch(() => setup.refuse(change.event.title));
    return;
  }
  const shown = normalizeEvent(change.event, setup.normalize);
  setup.track({ kind: OptimisticKind.Edit, event: shown }, Promise.resolve(attempt(() => onEventChange(change))));
}

function saveEvent(setup: EditorSetup, target: QuickEventTarget, event: EventEditorDraft, scope: ChangeScope) {
  if (target.mode === QuickEventMode.Create) {
    createEvent(setup, event);
    return;
  }
  const previous = dataOfEvent(target.occurrence.event, setup.lookup);
  const { originalStart } = target.occurrence;
  changeEvent(setup, { event: { ...event, id: previous.id }, previous, originalStart, scope, source: ChangeSource.Form });
}

function deleteHandlerOf(setup: EditorSetup, target: QuickEventTarget, close: () => void) {
  const canDelete = setup.props.onEventDelete !== undefined;
  if (target.mode !== QuickEventMode.Read || !canDelete) {
    return undefined;
  }
  return () => {
    deleteEvent(setup, target.occurrence, ChangeScope.All);
    close();
  };
}

function customPropsOf(editor: EventEditor, target: QuickEventTarget, setup: EditorSetup): EventEditorProps {
  const save = (event: EventEditorDraft) => {
    saveEvent(setup, target, event, ChangeScope.All);
    editor.close();
  };
  return {
    open: editor.state.isOpen,
    mode: editorModeOf(target),
    event: editorDraftOf(target, setup.lookup, setup.props.eventFields ?? []),
    anchor: target.anchor,
    onSave: save,
    onCancel: editor.close,
    onDelete: deleteHandlerOf(setup, target, editor.close),
  };
}

function builtInActionsOf(editor: EventEditor, target: QuickEventTarget, setup: EditorSetup): QuickEventActions {
  const base = editorDraftOf(target, setup.lookup, setup.props.eventFields ?? []);
  const previousRecurrence = target.mode === QuickEventMode.Read ? target.occurrence.event.recurrence : undefined;
  const rule = { format: setup.formatRule, previousRecurrence };
  return {
    onSave: (draft) => {
      const scope = draft.scope ?? ChangeScope.All;
      const event = fromQuickDraft(draft, base, setup.lookup.calendarIds, rule);
      saveEvent(setup, target, timedForScope(event, base, scope), scope);
      editor.close();
    },
    onDelete: (occurrence, scope = ChangeScope.All) => {
      deleteEvent(setup, occurrence, scope);
      editor.close();
    },
  };
}

export function editorBindingOf(editor: EventEditor, setup: EditorSetup, repeat?: RepeatSlot): EditorBinding {
  const { target } = editor.state;
  if (target === null) {
    return { kind: EditorKind.None };
  }
  const Editor = setup.props.eventEditor;
  if (Editor !== undefined) {
    return { kind: EditorKind.Custom, Editor, editorProps: customPropsOf(editor, target, setup) };
  }
  const actions = builtInActionsOf(editor, target, setup);
  const builtIn = { state: editor.state, context: setup.context, actions, onClose: editor.close, repeat };
  return { kind: EditorKind.BuiltIn, builtIn };
}
