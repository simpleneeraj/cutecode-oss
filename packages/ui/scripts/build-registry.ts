import { mkdirSync, writeFileSync } from "node:fs";
import path from "node:path";

import { registryItemSchema, registrySchema, type RegistryItem, type RegistryItemFile } from "shadcn/schema";

import { registry } from "../registry";
import { inlineCssImports, packageRoot, readPublishedPath, rewriteImports } from "./registry-source";

const outputFolder = path.resolve(packageRoot, "../../apps/docs/public/r");

const schemas = {
  item: "https://ui.shadcn.com/schema/registry-item.json",
  registry: "https://ui.shadcn.com/schema/registry.json",
};

function readFileContent(item: RegistryItem, file: RegistryItemFile) {
  const isStylesheet = file.path.endsWith(".css");
  if (isStylesheet) {
    return inlineCssImports(file.path);
  }
  return rewriteImports(registry.items, item, file.path);
}

function publishFile(file: RegistryItemFile) {
  return { ...file, path: readPublishedPath(file.path) };
}

function buildItem(item: RegistryItem) {
  const files = item.files?.map((file) => ({ ...publishFile(file), content: readFileContent(item, file) }));
  return registryItemSchema.parse({ $schema: schemas.item, ...item, files });
}

function writeJson(name: string, value: unknown) {
  writeFileSync(path.join(outputFolder, `${name}.json`), `${JSON.stringify(value, null, 2)}\n`);
}

mkdirSync(outputFolder, { recursive: true });

for (const item of registry.items) {
  writeJson(item.name, buildItem(item));
}

const items = registry.items.map((item) => ({ ...item, files: item.files?.map(publishFile) }));
writeJson("registry", registrySchema.parse({ $schema: schemas.registry, ...registry, items }));

console.log(`Wrote ${registry.items.length} registry items to ${path.relative(process.cwd(), outputFolder)}`);
