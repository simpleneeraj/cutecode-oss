import { Tab, Tabs } from "fumadocs-ui/components/tabs";
import { Fragment } from "react";

import { Callout } from "@/components/docs-mdx/callout";
import { CodeLanguage, highlightCode } from "@/components/docs-mdx/highlight-code";

type ComponentInstallProps = {
  item: string;
  from: string;
  names: string[];
};

const installTabs = ["CLI", "Manual"];

export async function ComponentInstall({ item, from, names }: ComponentInstallProps) {
  const [command, importLine] = await Promise.all([
    highlightCode({ code: `npx shadcn@latest add @cutecode/${item}`, language: CodeLanguage.Bash }),
    highlightCode({ code: `import { ${names.join(", ")} } from "${from}";`, language: CodeLanguage.Tsx }),
  ]);

  return (
    <Fragment>
      <Callout title="Registry not published yet">
        The CuteCode UI registry and the <code>@cutecode/ui</code> package are not published yet. The CLI command shows
        the planned shape and does not work today.
      </Callout>
      <Tabs items={installTabs}>
        <Tab value="CLI">{command}</Tab>
        <Tab value="Manual">{importLine}</Tab>
      </Tabs>
    </Fragment>
  );
}
