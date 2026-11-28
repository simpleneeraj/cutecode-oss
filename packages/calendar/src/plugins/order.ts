import type { PluginId } from "./types";

export type Ordered = {
  order?: number;
};

export type ContributionGroup<Item extends Ordered> = {
  pluginId: PluginId;
  items: Item[] | undefined;
};

export type OrderedItem<Item extends Ordered> = {
  pluginId: PluginId;
  pluginIndex: number;
  index: number;
  order: number;
  contribution: Item;
};

function compareItems<Item extends Ordered>(first: OrderedItem<Item>, second: OrderedItem<Item>): number {
  return first.order - second.order || first.pluginIndex - second.pluginIndex || first.index - second.index;
}

export function orderContributions<Item extends Ordered>(groups: ContributionGroup<Item>[]): OrderedItem<Item>[] {
  const flat = groups.flatMap((group, pluginIndex) =>
    (group.items ?? []).map((contribution, index) => ({
      pluginId: group.pluginId,
      pluginIndex,
      index,
      order: contribution.order ?? 0,
      contribution,
    })),
  );
  return flat.sort(compareItems);
}
