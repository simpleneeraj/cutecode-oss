import { Card, CardHeader, CardPanel, CardTitle } from "@cutecode/ui/components/card";
import { Separator } from "@cutecode/ui/components/separator";
import { separatorOrderSummaryStyles } from "./order-summary.style";

const lines = [
  { name: "Linen notebook, A5", price: "$18.00" },
  { name: "Brass pen", price: "$24.00" },
  { name: "Shipping", price: "$4.00" },
];

const styles = separatorOrderSummaryStyles();

export function SeparatorOrderSummary() {
  return (
    <Card className={styles.card()}>
      <CardHeader>
        <CardTitle>Order summary</CardTitle>
      </CardHeader>
      <CardPanel className={styles.panel()}>
        {lines.map((line) => (
          <div className={styles.row()} key={line.name}>
            <span className={styles.name()}>{line.name}</span>
            <span className={styles.muted()}>{line.price}</span>
          </div>
        ))}
        <Separator />
        <div className={styles.total()}>
          <span>Total</span>
          <span>$46.00</span>
        </div>
      </CardPanel>
    </Card>
  );
}
