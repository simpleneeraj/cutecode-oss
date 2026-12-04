"use client";

import { AnimatePresence, motion } from "motion/react";
import { useId, useState } from "react";

import { Button } from "../../components/button";
import { ToggleGroup, ToggleGroupItem } from "../../components/toggle-group";
import { CopyState, installCommand, PackageManager } from "./constants";
import { installCommandStyles } from "./style";

type InstallCommandProps = {
  item: string;
};

type CopyLabelProps = {
  copyState: CopyState;
};

type CopyCommandButtonProps = {
  command: string;
  commandId: string;
};

const styles = installCommandStyles();
const packageManagers = Object.values(PackageManager);

function CopyLabel({ copyState }: CopyLabelProps) {
  const CopyIcon = installCommand.copyIcons[copyState];

  return (
    <AnimatePresence initial={false} mode="wait">
      <motion.span
        animate={{ opacity: 1 }}
        className={styles.copyLabel()}
        exit={{ opacity: 0 }}
        initial={{ opacity: 0 }}
        key={copyState}
        transition={{ duration: 0.12 }}
      >
        <CopyIcon aria-hidden="true" className={styles.copyIcon()} />
        {installCommand.copyLabels[copyState]}
      </motion.span>
    </AnimatePresence>
  );
}

function CopyCommandButton({ command, commandId }: CopyCommandButtonProps) {
  const [copyState, setCopyState] = useState<CopyState>(CopyState.Idle);

  async function copyCommand() {
    const nextState = await Promise.resolve()
      .then(() => navigator.clipboard.writeText(command))
      .then(
        () => CopyState.Copied,
        () => CopyState.Failed,
      );
    setCopyState(nextState);
  }

  function resetCopyState() {
    setCopyState(CopyState.Idle);
  }

  return (
    <Button
      aria-describedby={commandId}
      aria-live="polite"
      onBlur={resetCopyState}
      onClick={copyCommand}
      onPointerLeave={resetCopyState}
      size="sm"
      variant={installCommand.copyVariants[copyState]}
    >
      <CopyLabel copyState={copyState} />
    </Button>
  );
}

function InstallCommand({ item }: InstallCommandProps) {
  const [packageManager, setPackageManager] = useState<PackageManager>(PackageManager.Npm);
  const runner = installCommand.runners[packageManager];
  const command = `${runner} ${item}`;
  const commandId = useId();

  function selectPackageManager(values: string[]) {
    const selected = packageManagers.find((manager) => values.includes(manager));
    if (selected) {
      setPackageManager(selected);
    }
  }

  return (
    <div className={styles.root()} data-slot="install-command">
      <div className={styles.top()}>
        <ToggleGroup
          aria-label={`Package manager for ${item}`}
          onValueChange={selectPackageManager}
          size="sm"
          value={[packageManager]}
        >
          {packageManagers.map((manager) => (
            <ToggleGroupItem key={manager} value={manager}>
              {manager}
            </ToggleGroupItem>
          ))}
        </ToggleGroup>
        <CopyCommandButton command={command} commandId={commandId} key={command} />
      </div>
      <p className={styles.line()}>
        <span aria-hidden="true" className={styles.prompt()}>
          $
        </span>
        <code className={styles.command()} id={commandId}>
          {runner} <span className={styles.item()}>{item}</span>
        </code>
      </p>
    </div>
  );
}

export { InstallCommand };
