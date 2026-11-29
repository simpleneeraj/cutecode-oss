import { KeyPlatform, type ShortcutGroup } from "../keyboard/shortcuts";
import { orderContributions, type OrderedItem } from "./order";
import type { ActivePlugin, PluginCommand } from "./types";

export type CommandKeyInput = {
  key: string;
  metaKey: boolean;
  ctrlKey: boolean;
  shiftKey: boolean;
  altKey: boolean;
};

export type BoundCommand = OrderedItem<PluginCommand> & {
  active: ActivePlugin;
};

export enum CommandModifier {
  Mod = "mod",
  Shift = "shift",
  Alt = "alt",
}

const modifierNames: string[] = Object.values(CommandModifier);

const modifierLabels: Record<KeyPlatform, Record<CommandModifier, string>> = {
  [KeyPlatform.Mac]: { [CommandModifier.Mod]: "⌘", [CommandModifier.Shift]: "⇧", [CommandModifier.Alt]: "⌥" },
  [KeyPlatform.Other]: { [CommandModifier.Mod]: "Ctrl", [CommandModifier.Shift]: "Shift", [CommandModifier.Alt]: "Alt" },
};

export const reservedKeys = ["d", "w", "m", "y", "a", "n", "t", "/", "?", "mod+d", "mod+z"];

function isModifier(key: string): key is CommandModifier {
  return modifierNames.includes(key);
}

export function comboOf(keys: string[]): string {
  const lowered = keys.map((key) => key.toLowerCase());
  const modifiers = Object.values(CommandModifier).filter((modifier) => lowered.includes(modifier));
  const main = lowered.filter((key) => !isModifier(key));
  return [...modifiers, ...main].join("+");
}

function comboOfInput(input: CommandKeyInput, platform: KeyPlatform): string {
  const isMod = platform === KeyPlatform.Mac ? input.metaKey : input.ctrlKey;
  const keys = [
    isMod ? CommandModifier.Mod : "",
    input.shiftKey ? CommandModifier.Shift : "",
    input.altKey ? CommandModifier.Alt : "",
    input.key,
  ];
  return comboOf(keys.filter((key) => key !== ""));
}

export function boundCommands(active: ActivePlugin[]): BoundCommand[] {
  const groups = active.map(({ plugin, contributes }) => ({ pluginId: plugin.manifest.id, items: contributes.commands }));
  const byId = new Map(active.map((entry) => [entry.plugin.manifest.id, entry]));
  return orderContributions(groups).flatMap((item) => {
    const owner = byId.get(item.pluginId);
    return owner === undefined ? [] : [{ ...item, active: owner }];
  });
}

export function matchCommand(input: CommandKeyInput, commands: BoundCommand[], platform: KeyPlatform): BoundCommand | null {
  const combo = comboOfInput(input, platform);
  const isReserved = reservedKeys.includes(combo);
  if (isReserved) {
    return null;
  }
  return commands.find((command) => comboOf(command.contribution.keys) === combo) ?? null;
}

function keyLabel(key: string, platform: KeyPlatform): string {
  const lowered = key.toLowerCase();
  return isModifier(lowered) ? modifierLabels[platform][lowered] : key.toUpperCase();
}

export function pluginShortcutGroups(commands: BoundCommand[], platform: KeyPlatform): ShortcutGroup[] {
  const groups = new Map<string, ShortcutGroup>();
  for (const command of commands) {
    const { plugin, context } = command.active;
    const group = groups.get(command.pluginId) ?? { title: plugin.manifest.name, rows: [] };
    const keys = command.contribution.keys.map((key) => keyLabel(key, platform));
    group.rows.push({ label: context.t(command.contribution.label), keys });
    groups.set(command.pluginId, group);
  }
  return [...groups.values()];
}
