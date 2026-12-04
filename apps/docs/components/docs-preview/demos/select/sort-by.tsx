import { Select, SelectItem, SelectPopup, SelectTrigger, SelectValue } from "@cutecode/ui/components/select";
import { Toolbar, ToolbarButton, ToolbarSeparator } from "@cutecode/ui/components/toolbar";
import { FilterIcon } from "@solar-icons/react/linear/filter";
import { selectSortByStyles } from "./sort-by.style";

const styles = selectSortByStyles();

const sortOrders = [
  { label: "Newest first", value: "newest" },
  { label: "Oldest first", value: "oldest" },
  { label: "Highest total", value: "total" },
  { label: "Customer name", value: "customer" },
];

export function SelectSortBy() {
  return (
    <Toolbar aria-label="Orders view">
      <ToolbarButton size="sm">
        <FilterIcon aria-hidden="true" />
        Filter
      </ToolbarButton>
      <ToolbarSeparator orientation="vertical" />
      <Select defaultValue="newest" items={sortOrders}>
        <ToolbarButton
          aria-label="Sort orders"
          className={styles.trigger()}
          render={<SelectTrigger size="sm" />}
        >
          <SelectValue />
        </ToolbarButton>
        <SelectPopup>
          {sortOrders.map((order) => (
            <SelectItem key={order.value} value={order.value}>
              {order.label}
            </SelectItem>
          ))}
        </SelectPopup>
      </Select>
    </Toolbar>
  );
}
