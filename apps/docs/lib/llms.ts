import { llms } from "fumadocs-core/source";

import { site } from "./site";
import { source } from "./source";

export const siteLlms = llms(source, {
  renderUrl: (item) => `${site.url}${item.url}`,
  renderPage: async (page) => {
    const markdown = await page.data.getText("processed");
    return `# ${page.data.title} (${site.url}${page.url})\n\n${markdown}`;
  },
});
