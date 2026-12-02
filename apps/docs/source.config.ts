import { remarkStructureDefaultOptions } from "fumadocs-core/mdx-plugins/remark-structure";
import { pageSchema } from "fumadocs-core/source/schema";
import { defineConfig, defineDocs } from "fumadocs-mdx/config";

type IndexNode = {
  type: string;
};

function isSelfClosingElement(node: IndexNode) {
  const isElement = node.type === "mdxJsxFlowElement";
  const hasChildren = "children" in node && Array.isArray(node.children) && node.children.length > 0;
  return isElement && !hasChildren;
}

function isSearchContent(node: IndexNode) {
  return remarkStructureDefaultOptions.types.includes(node.type) && !isSelfClosingElement(node);
}

export const docs = defineDocs({
  dir: "content/docs",
  docs: {
    schema: pageSchema.extend({ seoTitle: pageSchema.shape.description }),
    postprocess: { includeProcessedMarkdown: true },
  },
});

export default defineConfig({
  mdxOptions: {
    remarkStructureOptions: { types: isSearchContent },
    remarkNpmOptions: { persist: { id: "package-manager" } },
    rehypeCodeOptions: {
      themes: { light: "github-light-default", dark: "github-dark-default" },
      defaultColor: false,
    },
  },
});
