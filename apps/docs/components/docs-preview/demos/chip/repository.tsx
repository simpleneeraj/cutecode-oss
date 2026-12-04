"use client";

import { Card, CardDescription, CardFooter, CardHeader, CardPanel, CardTitle } from "@cutecode/ui/components/card";
import { Chip } from "@cutecode/ui/tactile/chip";
import { Tone } from "@cutecode/ui/tactile/tone";
import { GlobalIcon } from "@solar-icons/react/linear/global";

import { chipRepositoryStyles } from "./repository.style";

const languages = ["TypeScript", "React", "MIT license"];

const styles = chipRepositoryStyles();

export function ChipRepository() {
  return (
    <Card className={styles.card()}>
      <CardHeader>
        <CardTitle>cute-calendar</CardTitle>
        <CardDescription>A React calendar with day, week and month views and recurring events.</CardDescription>
      </CardHeader>
      <CardPanel className={styles.chips()}>
        <Chip icon={GlobalIcon} tone={Tone.Accent}>
          Public
        </Chip>
        {languages.map((language) => (
          <Chip key={language} tone={Tone.Gray}>
            {language}
          </Chip>
        ))}
      </CardPanel>
      <CardFooter className={styles.updated()}>Updated 2 days ago</CardFooter>
    </Card>
  );
}
