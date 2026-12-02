import { describe, expect, it } from "vitest";

import {
  ComposerKeyAction,
  getComposerQuery,
  insertComposerMention,
  matchesComposerQuery,
  readComposerKeyAction,
} from "./composer-query";

const plainKey = { shiftKey: false, isComposing: false, keyCode: 0 };

describe("readComposerKeyAction", () => {
  it("submits on Enter", () => {
    expect(readComposerKeyAction({ ...plainKey, key: "Enter" }, false)).toBe(ComposerKeyAction.Submit);
  });

  it("leaves Shift+Enter to add a new line", () => {
    expect(readComposerKeyAction({ ...plainKey, key: "Enter", shiftKey: true }, false)).toBe(ComposerKeyAction.None);
  });

  it("waits while an input method is composing", () => {
    expect(readComposerKeyAction({ ...plainKey, key: "Enter", isComposing: true }, false)).toBe(ComposerKeyAction.None);
    expect(readComposerKeyAction({ ...plainKey, key: "Enter", keyCode: 229 }, true)).toBe(ComposerKeyAction.None);
  });

  it("picks and moves through suggestions while they show", () => {
    expect(readComposerKeyAction({ ...plainKey, key: "Enter" }, true)).toBe(ComposerKeyAction.Pick);
    expect(readComposerKeyAction({ ...plainKey, key: "ArrowDown" }, true)).toBe(ComposerKeyAction.Next);
    expect(readComposerKeyAction({ ...plainKey, key: "Escape" }, true)).toBe(ComposerKeyAction.Dismiss);
    expect(readComposerKeyAction({ ...plainKey, key: "ArrowDown" }, false)).toBe(ComposerKeyAction.None);
  });
});

describe("getComposerQuery", () => {
  it("finds the mention at the caret", () => {
    const text = "Ask @Jor about it";
    expect(getComposerQuery(text, 8, "@")).toEqual({ text: "Jor", start: 4, end: 8 });
  });

  it("ignores a trigger after the caret", () => {
    expect(getComposerQuery("@Maya hi", 0, "@")).toBeNull();
  });

  it("ignores a trigger inside a word", () => {
    expect(getComposerQuery("mail me@home", 12, "@")).toBeNull();
  });

  it("replaces the query with the picked name and a space", () => {
    const text = "Ask @Jor about it";
    const query = { text: "Jor", start: 4, end: 8 };
    expect(insertComposerMention(text, query, "@Jordan")).toEqual({ text: "Ask @Jordan about it", caret: 12 });
  });

  it("matches labels without case or accents", () => {
    expect(matchesComposerQuery("Zoë", "zoe")).toBe(true);
  });
});
