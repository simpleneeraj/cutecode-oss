import { readFile } from "node:fs/promises";
import path from "node:path";

import { Tabs, TabsList, TabsPanel, TabsTab } from "@cutecode/ui/components/tabs";
import type { ReactNode } from "react";

import { CodeLanguage, highlightCode } from "@/components/docs-mdx/highlight-code";

import { demosAToB } from "./demo-groups/a-to-b";
import { demosCToF } from "./demo-groups/c-to-f";
import { demosGToO } from "./demo-groups/g-to-o";
import { demosPToS } from "./demo-groups/p-to-s";
import { demosTToZ } from "./demo-groups/t-to-z";
import { StageFit } from "./stage-fit";
import { previewStyles } from "./style";

enum PreviewTab {
  Preview = "preview",
  Code = "code",
}

const demos = { ...demosAToB, ...demosCToF, ...demosGToO, ...demosPToS, ...demosTToZ };

type DemoName = keyof typeof demos;

type DemoProps = {
  name: DemoName;
};

type PreviewCardProps = {
  code: ReactNode;
  children: ReactNode;
};

const demosRoot = path.join(process.cwd(), "components/docs-preview/demos");

const styles = previewStyles();

async function highlightDemo(name: DemoName) {
  const code = await readFile(path.join(demosRoot, `${name}.tsx`), "utf8");
  return highlightCode({ code, language: CodeLanguage.Tsx });
}

function PreviewCard({ code, children }: PreviewCardProps) {
  return (
    <Tabs className={styles.tray()} data-docs-demo="" defaultValue={PreviewTab.Preview}>
      <div className={styles.header()} data-demo-header="">
        <TabsList>
          <TabsTab value={PreviewTab.Preview}>Preview</TabsTab>
          <TabsTab value={PreviewTab.Code}>Code</TabsTab>
        </TabsList>
      </div>
      <TabsPanel value={PreviewTab.Preview}>
        <div className={styles.panel()}>
          <StageFit>{children}</StageFit>
        </div>
      </TabsPanel>
      <TabsPanel value={PreviewTab.Code}>
        <div className={styles.codePanel()}>{code}</div>
      </TabsPanel>
    </Tabs>
  );
}

export async function ComponentDemo({ name }: DemoProps) {
  const code = await highlightDemo(name);
  const Demo = demos[name];

  return (
    <PreviewCard code={code}>
      <Demo />
    </PreviewCard>
  );
}

export async function ComponentSource({ name }: DemoProps) {
  return highlightDemo(name);
}
