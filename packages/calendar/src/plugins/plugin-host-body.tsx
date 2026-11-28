"use client";

import { Skeleton } from "@cutecode/ui/components/skeleton";

import { LiveRegion } from "../parts/live-region";
import { PluginSlot } from "./plugin-slot";
import { PluginViewHost } from "./plugin-view-host";
import { PluginRuntimeContext } from "./runtime-context";
import { pluginStyles } from "./style";
import type { PluginHostProps } from "./types";
import { usePluginHost, type PluginHostInput } from "./use-plugin-host";

const hostCopy = {
  panel: "Plugin panel",
};

export type PluginHostBodyProps = PluginHostInput & Pick<PluginHostProps, "View">;

const styles = pluginStyles();

function PluginHostBody({ View, ...input }: PluginHostBodyProps) {
  const host = usePluginHost(input);
  const hasPanel = host.panel.length > 0;

  return (
    <PluginRuntimeContext value={host.runtime}>
      <div aria-busy={host.isBusy} className={styles.host()} data-slot="plugin-calendar" onKeyDownCapture={host.onKeyDown}>
        <div className={styles.layout()}>
          <div className={styles.main()}>
            {host.activeView === null ? (
              <View {...host.calendarProps} />
            ) : (
              <PluginViewHost
                data={host.viewData}
                navigation={host.viewNavigation}
                settings={host.settings}
                view={host.activeView}
              />
            )}
          </div>
          {hasPanel && (
            <aside aria-label={hostCopy.panel} className={styles.panel()} data-slot="plugin-panel">
              <PluginSlot entries={host.panel} fallback={<Skeleton className={styles.panelFallback()} />} />
            </aside>
          )}
        </div>
        <LiveRegion message={host.message} />
      </div>
    </PluginRuntimeContext>
  );
}

export { PluginHostBody };
