import type { EventField } from "../types";
import { orderContributions } from "./order";
import type { ActivePlugin, PluginEditorField, PluginId } from "./types";

export type FieldCollision = {
  pluginId: PluginId;
  name: string;
};

export type MergedFields = {
  fields: EventField[];
  collisions: FieldCollision[];
};

function plainField({ name, label, kind, placeholder, defaultValue }: PluginEditorField): EventField {
  return { name, label, kind, placeholder, defaultValue };
}

export function mergedEventFields(appFields: EventField[] | undefined, active: ActivePlugin[]): MergedFields {
  const fields = [...(appFields ?? [])];
  const collisions: FieldCollision[] = [];
  const groups = active.map(({ plugin, contributes }) => ({ pluginId: plugin.manifest.id, items: contributes.editorFields }));
  for (const item of orderContributions(groups)) {
    const isTaken = fields.some((field) => field.name === item.contribution.name);
    if (isTaken) {
      collisions.push({ pluginId: item.pluginId, name: item.contribution.name });
      continue;
    }
    fields.push(plainField(item.contribution));
  }
  return { fields, collisions };
}
