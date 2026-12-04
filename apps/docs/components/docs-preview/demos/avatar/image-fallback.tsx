"use client";

import { Avatar, AvatarFallback, AvatarImage, type AvatarPrimitive } from "@cutecode/ui/components/avatar";
import { useState } from "react";

import { avatarImageFallbackStyles } from "./image-fallback.style";

type PhotoStatus = AvatarPrimitive.Root.State["imageLoadingStatus"];

type Account = {
  id: string;
  name: string;
  initials: string;
  photo: string;
};

const accounts: Account[] = [
  { id: "workspace", name: "CuteCode workspace", initials: "CC", photo: "/brand/logo-mark.svg" },
  { id: "maya", name: "Maya Chen", initials: "MC", photo: "/brand/maya-chen.jpg" },
];

const statusText: Record<PhotoStatus, string> = {
  idle: "Waiting for the photo…",
  loading: "Loading the photo…",
  loaded: "Photo loaded",
  error: "No photo found, so initials show",
};

const styles = avatarImageFallbackStyles();

function AccountRow({ account }: { account: Account }) {
  const [status, setStatus] = useState<PhotoStatus>("idle");

  return (
    <li className={styles.row()}>
      <Avatar>
        <AvatarImage alt="" onLoadingStatusChange={setStatus} src={account.photo} />
        <AvatarFallback>{account.initials}</AvatarFallback>
      </Avatar>
      <div className={styles.text()}>
        <span className={styles.name()}>{account.name}</span>
        <span className={styles.status()}>{statusText[status]}</span>
      </div>
    </li>
  );
}

export function AvatarImageFallback() {
  return (
    <ul className={styles.list()}>
      {accounts.map((account) => (
        <AccountRow account={account} key={account.id} />
      ))}
    </ul>
  );
}
