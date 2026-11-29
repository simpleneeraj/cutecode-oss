import { eventKey } from "../roving-focus/focus-key";
import { QuickEventMode, type QuickEventTarget } from "./target";

const focusableSelector = "button, a[href], input, select, textarea, [tabindex]";

export function occurrenceElement(root: ParentNode | null, occurrenceKey: string): HTMLElement | null {
  const prefix = eventKey(occurrenceKey, "");
  const candidates = Array.from(root?.querySelectorAll<HTMLElement>("[data-focus-key]") ?? []);
  const matches = candidates.filter((element) => element.dataset.focusKey?.startsWith(prefix));
  const focused = matches.find((element) => element === element.ownerDocument.activeElement);
  return focused ?? matches[0] ?? null;
}

export function editorAnchorOf(root: HTMLElement | null, occurrenceKey: string, opener?: HTMLElement | null): HTMLElement | null {
  return opener ?? occurrenceElement(root, occurrenceKey) ?? root;
}

export function returnFocusOf(target: QuickEventTarget | null): HTMLElement | true {
  const anchor = target?.mode === QuickEventMode.Read ? target.anchor : null;
  const canReturn = anchor !== null && anchor.isConnected && anchor.matches(focusableSelector);
  return canReturn ? anchor : true;
}
