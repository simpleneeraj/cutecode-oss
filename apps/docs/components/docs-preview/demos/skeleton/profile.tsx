"use client";

import { Avatar, AvatarFallback } from "@cutecode/ui/components/avatar";
import { Button } from "@cutecode/ui/components/button";
import { Card, CardPanel } from "@cutecode/ui/components/card";
import { Skeleton } from "@cutecode/ui/components/skeleton";
import { RefreshIcon } from "@solar-icons/react/linear/refresh";
import { useTransition } from "react";

import { skeletonProfileStyles } from "./profile.style";

const loadDelay = 1500;
const styles = skeletonProfileStyles();

function loadProfile() {
  return new Promise<void>((resolve) => setTimeout(resolve, loadDelay));
}

function ProfilePlaceholder() {
  return (
    <div className={styles.row()}>
      <Skeleton className={styles.avatarShape()} />
      <div className={styles.text()}>
        <Skeleton className={styles.nameLine()} />
        <Skeleton className={styles.roleLine()} />
      </div>
    </div>
  );
}

function ProfileDetails() {
  return (
    <div className={styles.row()}>
      <Avatar aria-hidden="true" className={styles.avatar()}>
        <AvatarFallback>MR</AvatarFallback>
      </Avatar>
      <div className={styles.text()}>
        <span className={styles.name()}>Maya Ruiz</span>
        <span className={styles.role()}>Product designer at Northwind</span>
      </div>
    </div>
  );
}

export function SkeletonProfile() {
  const [isLoading, startLoading] = useTransition();

  return (
    <Card aria-busy={isLoading} className={styles.card()}>
      <CardPanel className={styles.panel()}>
        {isLoading ? <ProfilePlaceholder /> : <ProfileDetails />}
        <Button
          className={styles.action()}
          disabled={isLoading}
          onClick={() => startLoading(loadProfile)}
          size="sm"
          variant="gray"
        >
          <RefreshIcon aria-hidden="true" />
          Reload profile
        </Button>
      </CardPanel>
    </Card>
  );
}
