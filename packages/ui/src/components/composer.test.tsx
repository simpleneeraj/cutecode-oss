import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";

import { Composer, ComposerActions, ComposerInput, ComposerSubmit } from "./composer";
import { slotsIn } from "./markup.test.helpers";

function renderComposer(defaultValue?: string) {
  return renderToStaticMarkup(
    <Composer defaultValue={defaultValue} onSubmit={() => undefined}>
      <ComposerInput aria-label="Message Maya" />
      <ComposerActions>
        <ComposerSubmit />
      </ComposerActions>
    </Composer>,
  );
}

describe("Composer", () => {
  it("renders a form with a textarea and a send button", () => {
    const markup = renderComposer();
    expect(slotsIn(markup)).toEqual(
      expect.arrayContaining(["composer", "composer-input", "composer-actions", "composer-submit"]),
    );
    expect(markup).toContain('type="submit"');
    expect(markup).toContain('aria-label="Send"');
  });

  it("disables send until there is text", () => {
    expect(renderComposer()).toMatch(
      /data-slot="composer-submit"[^>]*disabled|disabled=""[^>]*data-slot="composer-submit"/,
    );
    expect(renderComposer("Lunch?")).not.toMatch(/disabled=""/);
  });
});
