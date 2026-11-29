import { quickEventLimits } from "./schema";

export enum InviteeKey {
  Add = "add",
  RemoveLast = "removeLast",
  None = "none",
}

export enum InviteeRefusal {
  None = "none",
  Duplicate = "duplicate",
  Full = "full",
}

export const inviteeRefusalCopy: Record<InviteeRefusal, string> = {
  [InviteeRefusal.None]: "",
  [InviteeRefusal.Duplicate]: "That person is already invited.",
  [InviteeRefusal.Full]: `You can invite up to ${quickEventLimits.invitees} people.`,
};

const addKeys = ["Enter", ","];

export function inviteeRefusalOf(invitees: string[], entry: string): InviteeRefusal {
  const name = entry.trim();
  if (name === "") {
    return InviteeRefusal.None;
  }
  if (invitees.includes(name)) {
    return InviteeRefusal.Duplicate;
  }
  const isFull = invitees.length >= quickEventLimits.invitees;
  return isFull ? InviteeRefusal.Full : InviteeRefusal.None;
}

export function withInvitee(invitees: string[], entry: string): string[] {
  const name = entry.trim();
  const isAccepted = name !== "" && inviteeRefusalOf(invitees, entry) === InviteeRefusal.None;
  return isAccepted ? [...invitees, name] : invitees;
}

export function inviteeKeyOf(key: string, entry: string): InviteeKey {
  const hasEntry = entry.trim() !== "";
  if (hasEntry && addKeys.includes(key)) {
    return InviteeKey.Add;
  }
  const isRemove = key === "Backspace" && entry === "";
  return isRemove ? InviteeKey.RemoveLast : InviteeKey.None;
}
