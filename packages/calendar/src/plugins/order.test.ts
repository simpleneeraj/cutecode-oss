import { describe, expect, it } from "vitest";

import { orderContributions } from "./order";

describe("orderContributions", () => {
  it("sorts by order, then plugin order, then index", () => {
    const ordered = orderContributions([
      { pluginId: "a", items: [{ id: "a1", order: 20 }, { id: "a2" }, { id: "a3", order: 10 }] },
      { pluginId: "b", items: [{ id: "b1", order: 10 }, { id: "b2" }] },
      { pluginId: "c", items: undefined },
    ]);
    expect(ordered.map((item) => item.contribution.id)).toEqual(["a2", "b2", "a3", "b1", "a1"]);
  });
});
