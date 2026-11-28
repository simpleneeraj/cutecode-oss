import type { EventField } from "../../types";
import type { QuickEventInput } from "./schema";

function textOf(formData: FormData, name: string): string {
  const value = formData.get(name);
  return typeof value === "string" ? value : "";
}

export function metaName(field: EventField): string {
  return `meta.${field.name}`;
}

export function readQuickEvent(formData: FormData, fields: EventField[] = []): QuickEventInput {
  const posted = fields.filter((field) => formData.has(metaName(field)));
  return {
    title: textOf(formData, "title"),
    calendarId: textOf(formData, "calendarId"),
    place: textOf(formData, "place"),
    invitees: formData.getAll("invitees").filter((invitee) => typeof invitee === "string"),
    meta: Object.fromEntries(posted.map((field) => [field.name, textOf(formData, metaName(field))])),
  };
}
