import { highlight } from "fumadocs-core/highlight";

import { DocsCodeBlock } from "./code-block";

export enum CodeLanguage {
  Tsx = "tsx",
  Bash = "bash",
}

type HighlightCodeOptions = {
  code: string;
  language: CodeLanguage;
  title?: string;
};

export function highlightCode({ code, language, title }: HighlightCodeOptions) {
  return highlight(code.trimEnd(), {
    lang: language,
    themes: { light: "github-light-default", dark: "github-dark-default" },
    defaultColor: false,
    meta: { title },
    components: { pre: DocsCodeBlock },
  });
}
