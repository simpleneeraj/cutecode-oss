import { createFromSource } from "fumadocs-core/search/server";

import { buildSearchIndex } from "@/lib/search-index";
import { source } from "@/lib/source";

export const { GET } = createFromSource(source, { buildIndex: buildSearchIndex });
