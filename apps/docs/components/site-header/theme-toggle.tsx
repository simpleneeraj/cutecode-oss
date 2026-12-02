"use client";

import { Button } from "@cutecode/ui/components/button";
import { MoonIcon } from "@solar-icons/react/linear/moon";
import { SunIcon } from "@solar-icons/react/linear/sun";
import { useTheme } from "fumadocs-ui/provider/base";

import { ThemePreference } from "@/components/customizer/constants";

import { siteHeaderStyles } from "./style";

const styles = siteHeaderStyles();

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();

  function toggleTheme() {
    const isDark = resolvedTheme === ThemePreference.Dark;
    setTheme(isDark ? ThemePreference.Light : ThemePreference.Dark);
  }

  return (
    <Button aria-label="Switch light and dark mode" onClick={toggleTheme} size="icon" variant="ghost">
      <SunIcon aria-hidden="true" className={styles.lightIcon()} />
      <MoonIcon aria-hidden="true" className={styles.darkIcon()} />
    </Button>
  );
}
