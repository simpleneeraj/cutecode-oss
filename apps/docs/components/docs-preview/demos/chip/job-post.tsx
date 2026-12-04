"use client";

import { Button } from "@cutecode/ui/components/button";
import { Card, CardDescription, CardFooter, CardHeader, CardPanel, CardTitle } from "@cutecode/ui/components/card";
import { Chip } from "@cutecode/ui/tactile/chip";
import { ClockCircleIcon } from "@solar-icons/react/linear/clock-circle";
import { MapPointIcon } from "@solar-icons/react/linear/map-point";
import { WalletIcon } from "@solar-icons/react/linear/wallet";

import { chipJobPostStyles } from "./job-post.style";

const styles = chipJobPostStyles();

export function ChipJobPost() {
  return (
    <Card className={styles.card()}>
      <CardHeader>
        <CardTitle>Senior product designer</CardTitle>
        <CardDescription>Northwind, design team</CardDescription>
      </CardHeader>
      <CardPanel className={styles.chips()}>
        <Chip icon={MapPointIcon}>Remote in Europe</Chip>
        <Chip icon={ClockCircleIcon}>Full time</Chip>
        <Chip icon={WalletIcon}>€90k to €110k</Chip>
      </CardPanel>
      <CardFooter>
        <Button className={styles.apply()}>Apply now</Button>
      </CardFooter>
    </Card>
  );
}
