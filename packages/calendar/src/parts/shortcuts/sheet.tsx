"use client";

import { Kbd, KbdGroup } from "@cutecode/ui/components/kbd";
import { use } from "react";

import { platformOf, shortcutGroups, type ShortcutGroup } from "../../keyboard";
import { PluginRuntimeContext } from "../../plugins/runtime-context";
import type { TextDirection } from "../../types";
import { ResponsiveDialog, type DialogCopy } from "../overlay/responsive-dialog";
import { shortcutSheetStyles } from "./style";
import type { ShortcutSheetState } from "./view-overlays";

type ShortcutSheetProps = {
  direction: TextDirection;
  shortcuts: ShortcutSheetState;
};

type ShortcutListProps = {
  direction: TextDirection;
  hasQuickAdd: boolean;
};

const sheetCopy: DialogCopy = {
  title: "Keyboard shortcuts",
  description: "Move around the calendar and edit events without a pointer.",
};

const styles = shortcutSheetStyles();

function copyOfSheet(): DialogCopy {
  return sheetCopy;
}

type ShortcutGroupListProps = {
  group: ShortcutGroup;
};

function ShortcutGroupList({ group }: ShortcutGroupListProps) {
  return (
    <section aria-label={group.title} className={styles.group()}>
      <h3 className={styles.title()}>{group.title}</h3>
      <dl className={styles.rows()}>
        {group.rows.map((row) => (
          <div key={row.label} className={styles.row()}>
            <dt className={styles.label()}>{row.label}</dt>
            <dd className={styles.keys()}>
              <KbdGroup>
                {row.keys.map((key) => (
                  <Kbd key={key}>{key}</Kbd>
                ))}
              </KbdGroup>
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

function ShortcutList({ direction, hasQuickAdd }: ShortcutListProps) {
  const runtime = use(PluginRuntimeContext);
  const platform = platformOf(navigator.userAgent);
  const groups = shortcutGroups({ platform, direction, extra: runtime.shortcutGroupsOf(platform), hasQuickAdd });
  return (
    <div className={styles.body()}>
      {groups.map((group) => (
        <ShortcutGroupList key={group.title} group={group} />
      ))}
    </div>
  );
}

function ShortcutSheet({ direction, shortcuts }: ShortcutSheetProps) {
  const { isOpen, hasQuickAdd, onClose } = shortcuts;
  return (
    <ResponsiveDialog copyOf={copyOfSheet} dismiss={{ isSaving: false, onClose }} value={isOpen ? sheetCopy : null}>
      {() => <ShortcutList direction={direction} hasQuickAdd={hasQuickAdd} />}
    </ResponsiveDialog>
  );
}

export { ShortcutSheet };
