"use client";

import {
  AlertDialog,
  AlertDialogClose,
  AlertDialogCreateHandle,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogPopup,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@cutecode/ui/components/alert-dialog";
import { Button } from "@cutecode/ui/components/button";
import { KeyMinimalisticIcon } from "@solar-icons/react/linear/key-minimalistic";
import { Fragment, useState } from "react";
import { alertDialogRevokeKeyStyles } from "./revoke-key.style";

const styles = alertDialogRevokeKeyStyles();

type ApiKey = { id: string; name: string; preview: string; lastUsed: string };

const startingKeys: ApiKey[] = [
  { id: "key-production", lastUsed: "Used 4 minutes ago", name: "Production server", preview: "sk_live_...8f2a" },
  { id: "key-staging", lastUsed: "Used yesterday", name: "Staging", preview: "sk_test_...91cd" },
  { id: "key-ci", lastUsed: "Never used", name: "GitHub Actions", preview: "sk_test_...04be" },
];

const revokeHandle = AlertDialogCreateHandle<ApiKey>();

function KeyRow({ apiKey }: { apiKey: ApiKey }) {
  return (
    <li className={styles.row()}>
      <KeyMinimalisticIcon aria-hidden="true" className={styles.icon()} />
      <div className={styles.details()}>
        <span className={styles.name()}>{apiKey.name}</span>
        <span className={styles.meta()}>
          {apiKey.preview} · {apiKey.lastUsed}
        </span>
      </div>
      <AlertDialogTrigger
        handle={revokeHandle}
        payload={apiKey}
        render={<Button aria-label={`Revoke ${apiKey.name}`} size="sm" variant="destructive-outline" />}
      >
        Revoke
      </AlertDialogTrigger>
    </li>
  );
}

function RevokeConfirm({ apiKey, onRevoke }: { apiKey: ApiKey | undefined; onRevoke: (id: string) => void }) {
  if (!apiKey) {
    return null;
  }

  return (
    <AlertDialogPopup>
      <AlertDialogHeader>
        <AlertDialogTitle>Revoke {apiKey.name}?</AlertDialogTitle>
        <AlertDialogDescription>
          Requests that use {apiKey.preview} fail right away. Apps that still use it stop working.
        </AlertDialogDescription>
      </AlertDialogHeader>
      <AlertDialogFooter>
        <AlertDialogClose render={<Button variant="gray" />}>Cancel</AlertDialogClose>
        <AlertDialogClose onClick={() => onRevoke(apiKey.id)} render={<Button variant="destructive" />}>
          Revoke key
        </AlertDialogClose>
      </AlertDialogFooter>
    </AlertDialogPopup>
  );
}

export function AlertDialogRevokeKey() {
  const [keys, setKeys] = useState(startingKeys);
  const hasKeys = keys.length > 0;

  function revokeKey(id: string) {
    setKeys((current) => current.filter((apiKey) => apiKey.id !== id));
  }

  return (
    <Fragment>
      <ul className={styles.list()}>
        {keys.map((apiKey) => (
          <KeyRow apiKey={apiKey} key={apiKey.id} />
        ))}
        {hasKeys ? null : <li className={styles.empty()}>No API keys. Requests need a key to reach the API.</li>}
      </ul>
      <AlertDialog handle={revokeHandle}>
        {({ payload }) => <RevokeConfirm apiKey={payload} onRevoke={revokeKey} />}
      </AlertDialog>
    </Fragment>
  );
}
