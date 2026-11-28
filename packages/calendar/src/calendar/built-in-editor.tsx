"use client";

import { LazyQuickEvent } from "../parts/quick-event/lazy";
import type { BuiltInEditorBinding } from "./use-event-editor";

type BuiltInEditorProps = {
  editor: BuiltInEditorBinding;
};

function BuiltInEditor({ editor }: BuiltInEditorProps) {
  const target = editor.state.isOpen ? editor.state.target : null;
  const session = { target, isSaving: false, onClose: editor.onClose };

  return <LazyQuickEvent actions={editor.actions} context={editor.context} repeat={editor.repeat} session={session} />;
}

export { BuiltInEditor };
