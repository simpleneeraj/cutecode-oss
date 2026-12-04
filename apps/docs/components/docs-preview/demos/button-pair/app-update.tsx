"use client";

import { Card, CardDescription, CardHeader, CardPanel, CardTitle } from "@cutecode/ui/components/card";
import { ButtonPair } from "@cutecode/ui/tactile/button-pair";
import { RestartIcon } from "@solar-icons/react/linear/restart";
import { Fragment, useState } from "react";

import { buttonPairAppUpdateStyles } from "./app-update.style";

enum UpdateStatus {
  Ready = "ready",
  Restarted = "restarted",
  Later = "later",
}

const statusMessages: Record<UpdateStatus, string> = {
  [UpdateStatus.Ready]: "Your open files stay open after the restart.",
  [UpdateStatus.Restarted]: "You’re on version 2.4.",
  [UpdateStatus.Later]: "The update installs the next time you quit.",
};

const styles = buttonPairAppUpdateStyles();

export function ButtonPairAppUpdate() {
  const [status, setStatus] = useState(UpdateStatus.Ready);

  return (
    <Card className={styles.card()}>
      <CardHeader className={styles.header()}>
        <RestartIcon aria-hidden="true" className={styles.icon()} />
        <div className={styles.text()}>
          <CardTitle>Version 2.4 is ready</CardTitle>
          <CardDescription>Restart the app to finish the update.</CardDescription>
        </div>
      </CardHeader>
      <CardPanel className={styles.panel()}>
        <ButtonPair
          label="Install update"
          onPrimaryClick={() => setStatus(UpdateStatus.Restarted)}
          onSecondaryClick={() => setStatus(UpdateStatus.Later)}
          primary={
            <Fragment>
              <RestartIcon aria-hidden="true" />
              Restart now
            </Fragment>
          }
          secondary="Later"
        />
        <span aria-live="polite" className={styles.status()}>
          {statusMessages[status]}
        </span>
      </CardPanel>
    </Card>
  );
}
