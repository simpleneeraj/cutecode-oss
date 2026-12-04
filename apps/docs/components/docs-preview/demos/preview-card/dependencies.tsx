"use client";

import {
  PreviewCard,
  PreviewCardCreateHandle,
  PreviewCardPopup,
  PreviewCardTrigger,
} from "@cutecode/ui/components/preview-card";
import { CodeIcon } from "@solar-icons/react/linear/code";
import { ScaleIcon } from "@solar-icons/react/linear/scale";
import { Fragment } from "react";

import { previewCardDependenciesStyles } from "./dependencies.style";

type Dependency = {
  name: string;
  version: string;
  description: string;
  language: string;
  license: string;
};

const dependencies: Dependency[] = [
  {
    name: "@base-ui/react",
    version: "1.9.0",
    description: "Unstyled React parts for accessible menus, dialogs, fields and more.",
    language: "TypeScript",
    license: "MIT",
  },
  {
    name: "motion",
    version: "14.14.0",
    description: "Animation library for React with springs, gestures and layout transitions.",
    language: "TypeScript",
    license: "MIT",
  },
  {
    name: "tailwind-variants",
    version: "4.0.2",
    description: "Typed Tailwind class recipes with slots and variants.",
    language: "TypeScript",
    license: "MIT",
  },
];

const dependencyCard = PreviewCardCreateHandle<Dependency>();

const styles = previewCardDependenciesStyles();

function DependencyDetails({ dependency }: { dependency: Dependency }) {
  return (
    <Fragment>
      <span className={styles.name()}>{dependency.name}</span>
      <p className={styles.description()}>{dependency.description}</p>
      <div className={styles.details()}>
        <span className={styles.detail()}>
          <CodeIcon aria-hidden="true" className={styles.icon()} />
          {dependency.language}
        </span>
        <span className={styles.detail()}>
          <ScaleIcon aria-hidden="true" className={styles.icon()} />
          {dependency.license} license
        </span>
      </div>
    </Fragment>
  );
}

export function PreviewCardDependencies() {
  return (
    <div className={styles.list()}>
      <span className={styles.heading()}>Dependencies</span>
      {dependencies.map((dependency) => (
        <div className={styles.row()} key={dependency.name}>
          <PreviewCardTrigger
            className={styles.trigger()}
            handle={dependencyCard}
            href={`https://www.npmjs.com/package/${dependency.name}`}
            payload={dependency}
            rel="noreferrer"
            target="_blank"
          >
            {dependency.name}
          </PreviewCardTrigger>
          <span className={styles.version()}>{dependency.version}</span>
        </div>
      ))}
      <PreviewCard handle={dependencyCard}>
        {({ payload }) => (
          <PreviewCardPopup align="start" className={styles.popup()}>
            {payload ? <DependencyDetails dependency={payload} /> : null}
          </PreviewCardPopup>
        )}
      </PreviewCard>
    </div>
  );
}
