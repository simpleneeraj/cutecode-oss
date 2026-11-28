"use client";

import { use } from "react";

import { selectViewChoice, viewChoicesOf } from "../../parts/calendar-toolbar/view-options";
import { PluginRuntimeContext } from "../../plugins/runtime-context";
import type { ViewKind } from "../../types";
import { AddButton } from "./add-button";
import { phoneStyles } from "./style";
import { PhoneTabBar } from "./tab-bar";
import type { AddEvent } from "./use-add-event";

export type PhoneTabs = {
  views: ViewKind[];
  current: ViewKind;
  onSelect: (view: ViewKind) => void;
};

type PhoneFooterProps = {
  tabs: PhoneTabs;
  onAdd: AddEvent | undefined;
};

const styles = phoneStyles();

function PhoneFooter({ tabs, onAdd }: PhoneFooterProps) {
  const runtime = use(PluginRuntimeContext);
  const choices = viewChoicesOf(tabs.views, runtime);

  return (
    <footer className={styles.footer()}>
      {onAdd && <AddButton onAdd={onAdd} />}
      {choices.length > 1 && (
        <div className={styles.tabs()}>
          <PhoneTabBar
            choices={choices}
            current={tabs.current}
            onSelect={(key) => selectViewChoice(key, tabs.onSelect, runtime)}
          />
        </div>
      )}
    </footer>
  );
}

export { PhoneFooter };
