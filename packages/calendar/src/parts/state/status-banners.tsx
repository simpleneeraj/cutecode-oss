import { Fragment, use, type ReactNode } from "react";

import { PluginRuntimeContext } from "../../plugins/runtime-context";
import { OfflineBanner } from "./offline-banner";
import { CalendarStatusKind, type CalendarStatus } from "./status";

type StatusBannersProps = {
  status: CalendarStatus;
  timeZoneBanner?: ReactNode;
};

function StatusBanners({ status, timeZoneBanner }: StatusBannersProps) {
  const isOffline = status.kind === CalendarStatusKind.Offline;
  const runtime = use(PluginRuntimeContext);

  return (
    <Fragment>
      {isOffline && <OfflineBanner />}
      {timeZoneBanner}
      {runtime.renderBelowToolbar()}
    </Fragment>
  );
}

export { StatusBanners };
