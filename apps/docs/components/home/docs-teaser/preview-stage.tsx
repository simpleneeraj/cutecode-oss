"use client";

import { ViewTransition } from "react";

import { DesignsFolder } from "@/components/home/demo-objects/designs-folder";

import { PreviewTab } from "./constants";
import { FolderCode } from "./folder-code";
import { docsTeaserStyles } from "./style";

type PreviewStageProps = {
  tab: PreviewTab;
};

const styles = docsTeaserStyles();

export function PreviewStage({ tab }: PreviewStageProps) {
  const isPreview = tab === PreviewTab.Preview;

  return (
    <div className={styles.stage()}>
      <ViewTransition key={tab}>
        <div className={styles.stageContent({ isPreview })}>{isPreview ? <DesignsFolder /> : <FolderCode />}</div>
      </ViewTransition>
    </div>
  );
}
