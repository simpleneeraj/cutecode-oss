import { useState, type ComponentType } from "react";

import {
  QuickEventMode,
  type QuickEventActions,
  type QuickEventContext,
  type QuickEventTarget,
  type RepeatSlot,
} from "../parts/quick-event/target";
import { ChangeScope, ChangeSource, type EventOccurrence } from "../types";
import { closedEditor, editorDraftOf, editorModeOf, fromQuickDraft, newEventOf, type EditorState } from "./editor";
import { dataOfEvent, occurrenceOutput, type EventLookup } from "./lookup";
import type { CalendarProps, EventEditorDraft, EventEditorProps } from "./props";

export enum EditorKind {
  None = "none",
  BuiltIn = "builtIn",
  Custom = "custom",
}

export type EditorSetup = {
  props: CalendarProps;
  lookup: EventLookup;
  context: QuickEventContext;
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

export function useEventEditor(): EventEditor {
  const [state, setState] = useState(closedEditor);
  const open = (target: QuickEventTarget) => setState({ isOpen: true, target });
  const close = () => setState((current) => ({ ...current, isOpen: false }));
  return { state, open, close };
}

export function deleteEvent(setup: EditorSetup, occurrence: EventOccurrence, scope: ChangeScope) {
  setup.props.onEventDelete?.({ ...occurrenceOutput(occurrence, setup.lookup), scope });
}

function saveEvent(setup: EditorSetup, target: QuickEventTarget, event: EventEditorDraft, scope: ChangeScope) {
  const { props, lookup } = setup;
  if (target.mode === QuickEventMode.Create) {
    props.onEventCreate?.(newEventOf(event));
    return;
  }
  const previous = dataOfEvent(target.occurrence.event, lookup);
  const { originalStart } = target.occurrence;
  props.onEventChange?.({ event: { ...event, id: previous.id }, previous, originalStart, scope, source: ChangeSource.Form });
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
  return {
    onSave: (draft) => {
      saveEvent(setup, target, fromQuickDraft(draft, base), draft.scope ?? ChangeScope.All);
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
