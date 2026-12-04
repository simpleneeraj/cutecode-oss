import { Card, CardDescription, CardHeader, CardPanel, CardTitle } from "@cutecode/ui/components/card";
import { Meter, MeterIndicator, MeterLabel, MeterTrack, MeterValue } from "@cutecode/ui/components/meter";
import { Fragment } from "react";
import { cardStatStyles } from "./stat.style";

const usage = [
  { title: "Storage", description: "Snippets, images and exports.", used: "32.4 of 50 GB", value: 32.4, max: 50 },
  { title: "Exports", description: "Resets on January 1.", used: "812 of 1,000", value: 812, max: 1000 },
];

const styles = cardStatStyles();

export function CardStat() {
  return (
    <Fragment>
      {usage.map((item) => (
        <Card className={styles.card()} key={item.title}>
          <CardHeader>
            <CardTitle>{item.title}</CardTitle>
            <CardDescription>{item.description}</CardDescription>
          </CardHeader>
          <CardPanel>
            <Meter max={item.max} value={item.value}>
              <div className={styles.summary()}>
                <MeterLabel>{item.used}</MeterLabel>
                <MeterValue />
              </div>
              <MeterTrack>
                <MeterIndicator />
              </MeterTrack>
            </Meter>
          </CardPanel>
        </Card>
      ))}
    </Fragment>
  );
}
