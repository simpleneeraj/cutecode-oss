import { ChatRoundIcon } from "@solar-icons/react/linear/chat-round";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";

import { NotificationStack } from "./index";

const notifications = ["first", "second", "third"].map((id) => ({
  id,
  icon: ChatRoundIcon,
  title: "Messages",
  time: "now",
  body: "Grace replied.",
}));

function readPlateClasses(markup: string) {
  return [...markup.matchAll(/<div aria-hidden="true" class="([^"]*)"/g)].map((match) => match[1].split(" "));
}

describe("NotificationStack", () => {
  it("draws one plate per hidden notification, up to two", () => {
    const markup = renderToStaticMarkup(<NotificationStack notifications={notifications} />);

    expect(readPlateClasses(markup)).toHaveLength(2);
  });

  it("draws solid plates without the glass utility", () => {
    const markup = renderToStaticMarkup(<NotificationStack notifications={notifications} />);

    for (const classes of readPlateClasses(markup)) {
      expect(classes).not.toContain("glass");
      expect(classes).toContain("bg-glass");
    }
  });
});
