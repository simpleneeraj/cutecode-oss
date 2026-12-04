import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";

import { Avatar, AvatarFallback, AvatarGroup, AvatarGroupCount, AvatarGroupTopmost } from "./avatar";
import { slotsIn } from "./markup.test.helpers";

describe("Avatar", () => {
  it("renders its data-slot part", () => {
    const markup = renderToStaticMarkup(
      <Avatar>
        <AvatarFallback>NS</AvatarFallback>
      </Avatar>,
    );
    expect(markup).toContain('data-slot="avatar"');
  });

  it("overlaps avatars in a group and ends with a count", () => {
    const markup = renderToStaticMarkup(
      <AvatarGroup>
        <Avatar>
          <AvatarFallback>MC</AvatarFallback>
        </Avatar>
        <AvatarGroupCount>+3</AvatarGroupCount>
      </AvatarGroup>,
    );
    expect(slotsIn(markup)).toEqual(expect.arrayContaining(["avatar-group", "avatar", "avatar-group-count"]));
  });

  it("sizes and scales its text from --avatar-size", () => {
    const markup = renderToStaticMarkup(
      <AvatarGroup>
        <Avatar>
          <AvatarFallback>MC</AvatarFallback>
        </Avatar>
        <AvatarGroupCount>+3</AvatarGroupCount>
      </AvatarGroup>,
    );
    expect(markup.match(/size-avatar/g)).toHaveLength(2);
    expect(markup.match(/text-avatar/g)).toHaveLength(2);
    expect(markup).toContain("text-foreground");
    expect(markup).toContain("relative isolate");
  });

  it("cuts overlaps with the first avatar on top by default", () => {
    const markup = renderToStaticMarkup(<AvatarGroup />);
    expect(markup).toContain('data-topmost="first"');
    expect(markup).toContain("avatar-group-overlap");
  });

  it("puts the last avatar on top when asked", () => {
    const markup = renderToStaticMarkup(<AvatarGroup topmost={AvatarGroupTopmost.Last} />);
    expect(markup).toContain('data-topmost="last"');
  });
});
