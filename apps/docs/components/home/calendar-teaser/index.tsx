import { Chip } from "@cutecode/ui/tactile/chip";
import { Tone } from "@cutecode/ui/tactile/tone";

import { CalendarStackIcon } from "@/components/brand-icons/calendar-stack-icon";
import { ArrowLink } from "@/components/home/arrow-link";
import { FeatureList } from "@/components/home/feature-list";
import { homeSectionStyles } from "@/components/home/section/style";
import { SectionHeading } from "@/components/home/section-heading";
import { siteLinks } from "@/components/site-header/constants";

import { CalendarMock } from "./calendar-mock";
import { calendarPoints } from "./constants";
import { calendarTeaserStyles } from "./style";

const section = homeSectionStyles();
const styles = calendarTeaserStyles();

export function CalendarTeaser() {
  return (
    <section className={section.root()} id="calendar">
      <div className={section.feature()}>
        <SectionHeading
          eyebrow={
            <span className={styles.eyebrow()}>
              <span className={styles.eyebrowIcon()}>
                <CalendarStackIcon />
              </span>
              <Chip tone={Tone.Gray}>Calendar</Chip>
            </span>
          }
          lead="Most kits stop at picking a date. CuteUI ships a full scheduler you can drop into your app."
          title="A real calendar, not a date picker."
        >
          <FeatureList points={calendarPoints} />
          <ArrowLink href={siteLinks.calendar}>Explore the calendar</ArrowLink>
        </SectionHeading>
        <CalendarMock />
      </div>
    </section>
  );
}
