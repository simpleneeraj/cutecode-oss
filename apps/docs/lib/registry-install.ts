const defaultRunner = "npx";

export function registryItemName(item: string) {
  return `@cutecode/${item}`;
}

export function registryInstallCommand(item: string, runner = defaultRunner) {
  return `${runner} shadcn@latest add ${registryItemName(item)}`;
}
