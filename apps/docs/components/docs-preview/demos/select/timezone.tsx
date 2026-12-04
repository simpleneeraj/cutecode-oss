import {
  Select,
  SelectGroup,
  SelectGroupLabel,
  SelectItem,
  SelectLabel,
  SelectPopup,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
} from "@cutecode/ui/components/select";
import { selectTimezoneStyles } from "./timezone.style";

const styles = selectTimezoneStyles();

const regions = [
  {
    label: "Americas",
    zones: [
      { label: "Pacific Time, Los Angeles", value: "America/Los_Angeles" },
      { label: "Eastern Time, New York", value: "America/New_York" },
      { label: "Brasília Time, São Paulo", value: "America/Sao_Paulo" },
    ],
  },
  {
    label: "Europe",
    zones: [
      { label: "Greenwich Mean Time, London", value: "Europe/London" },
      { label: "Central European Time, Berlin", value: "Europe/Berlin" },
    ],
  },
  {
    label: "Asia and Pacific",
    zones: [
      { label: "India Standard Time, Kolkata", value: "Asia/Kolkata" },
      { label: "Japan Standard Time, Tokyo", value: "Asia/Tokyo" },
      { label: "Australian Eastern Time, Sydney", value: "Australia/Sydney" },
    ],
  },
];

const zones = regions.flatMap((region) => region.zones);

export function SelectTimezone() {
  return (
    <div className={styles.root()}>
      <Select defaultValue="Europe/London" items={zones}>
        <SelectLabel>Time zone</SelectLabel>
        <SelectTrigger>
          <SelectValue />
        </SelectTrigger>
        <SelectPopup>
          {regions.map((region, index) => (
            <SelectGroup key={region.label}>
              {index > 0 && <SelectSeparator />}
              <SelectGroupLabel>{region.label}</SelectGroupLabel>
              {region.zones.map((zone) => (
                <SelectItem key={zone.value} value={zone.value}>
                  {zone.label}
                </SelectItem>
              ))}
            </SelectGroup>
          ))}
        </SelectPopup>
      </Select>
    </div>
  );
}
