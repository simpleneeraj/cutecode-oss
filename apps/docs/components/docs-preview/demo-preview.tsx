"use client";

import { demosAToB } from "./demo-groups/a-to-b";
import { demosCToF } from "./demo-groups/c-to-f";
import { demosGToO } from "./demo-groups/g-to-o";
import { demosPToS } from "./demo-groups/p-to-s";
import { demosTToZ } from "./demo-groups/t-to-z";

const demos = { ...demosAToB, ...demosCToF, ...demosGToO, ...demosPToS, ...demosTToZ };

export type DemoName = keyof typeof demos;

type DemoPreviewProps = {
  name: DemoName;
};

export function DemoPreview({ name }: DemoPreviewProps) {
  const Demo = demos[name];
  return <Demo />;
}
