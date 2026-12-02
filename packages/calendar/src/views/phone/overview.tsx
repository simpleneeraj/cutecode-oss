"use client";

import { resolveSettings } from "../../locale";
import { AgendaListView } from "../../parts/agenda-list/view";
import { allViews } from "../../parts/calendar-toolbar/view-options";
import { LiveRegion } from "../../parts/live-region";
import { useAnnouncer } from "../../parts/live-region/use-announcer";
import { MonthGridView } from "../../parts/month-grid/view";
import { AnnouncementKind, ViewKind } from "../../types";
import { PhoneFooter } from "./footer";
import { phoneTabOf, phoneTabsOf } from "./layout";
import type { PhoneShellProps } from "./props";
import { phoneStyles } from "./style";
import { usePhoneAddEvent } from "./use-add-event";

const styles = phoneStyles();

function PhoneOverview({ phone }: PhoneShellProps) {
  const { announce, message } = useAnnouncer(resolveSettings(phone.options));
  const addEvent = usePhoneAddEvent(phone);
  const { view } = phone.navigation;
  const selectView = (next: ViewKind) => {
    phone.navigation.onViewChange(next);
    announce({ kind: AnnouncementKind.ViewChanged, view: next });
  };
  const tabs = {
    views: phoneTabsOf(phone.navigation.views ?? allViews),
    current: phoneTabOf(view),
    onSelect: selectView,
  };

  return (
    <div className={styles.overview()} data-phone-overview="" data-slot="phone-overview">
      {view === ViewKind.Month ? <MonthGridView calendar={phone} /> : <AgendaListView calendar={phone} />}
      <PhoneFooter onAdd={addEvent} tabs={tabs} />
      {message && <LiveRegion message={message} />}
    </div>
  );
}

export { PhoneOverview };
