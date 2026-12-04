import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";

import { Avatar, AvatarFallback, AvatarGroup, AvatarGroupCount } from "./avatar";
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
});
