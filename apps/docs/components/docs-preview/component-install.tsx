import { CodeBlockTab, CodeBlockTabs, CodeBlockTabsList, CodeBlockTabsTrigger } from "fumadocs-ui/components/codeblock";
import { Tab, Tabs } from "fumadocs-ui/components/tabs";
import { Fragment } from "react";

import { Callout } from "@/components/docs-mdx/callout";
import { CodeLanguage, highlightCode } from "@/components/docs-mdx/highlight-code";
import { registryInstallCommand } from "@/lib/registry-install";

type ComponentInstallProps = {
  item: string;
  from: string;
  names: string[];
};

const installTabs = ["CLI", "Manual"];

const packageManagers = [
  { name: "npm", runner: "npx" },
  { name: "pnpm", runner: "pnpm dlx" },
  { name: "yarn", runner: "yarn dlx" },
  { name: "bun", runner: "bunx --bun" },
];

const packageManagerGroup = "package-manager";

async function InstallCommand({ item }: Pick<ComponentInstallProps, "item">) {
  const blocks = await Promise.all(
    packageManagers.map(({ runner }) =>
      highlightCode({ code: registryInstallCommand(item, runner), language: CodeLanguage.Bash }),
    ),
  );

  return (
    <CodeBlockTabs defaultValue={packageManagers[0]?.name} groupId={packageManagerGroup} persist>
      <CodeBlockTabsList>
        {packageManagers.map(({ name }) => (
          <CodeBlockTabsTrigger key={name} value={name}>
            {name}
          </CodeBlockTabsTrigger>
        ))}
      </CodeBlockTabsList>
      {packageManagers.map(({ name }, index) => (
        <CodeBlockTab key={name} value={name}>
          {blocks[index]}
        </CodeBlockTab>
      ))}
    </CodeBlockTabs>
  );
}

export async function ComponentInstall({ item, from, names }: ComponentInstallProps) {
  const importLine = await highlightCode({
    code: `import { ${names.join(", ")} } from "${from}";`,
    language: CodeLanguage.Tsx,
  });

  return (
    <Fragment>
      <Callout title="Registry not published yet">
        The CuteCode UI registry and the <code>@cutecode/ui</code> package are not published yet. The CLI command shows
        the planned shape and does not work today.
      </Callout>
      <Tabs items={installTabs}>
        <Tab value="CLI">
          <InstallCommand item={item} />
        </Tab>
        <Tab value="Manual">{importLine}</Tab>
      </Tabs>
    </Fragment>
  );
}
