import { Card, CardDescription, CardHeader, CardTitle } from "@cutecode/ui/components/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@cutecode/ui/components/table";
import { cardTableStyles } from "./table.style";

const members = [
  { name: "Maya Chen", email: "maya@studio.dev", role: "Owner" },
  { name: "Leo Park", email: "leo@studio.dev", role: "Editor" },
  { name: "Sara Ruiz", email: "sara@studio.dev", role: "Viewer" },
];

const styles = cardTableStyles();

export function CardTableExample() {
  return (
    <Card className={styles.card()}>
      <CardHeader>
        <CardTitle>Team</CardTitle>
        <CardDescription>3 people can open this workspace.</CardDescription>
      </CardHeader>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Name</TableHead>
            <TableHead>Email</TableHead>
            <TableHead>Role</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {members.map((member) => (
            <TableRow key={member.email}>
              <TableCell className={styles.name()}>{member.name}</TableCell>
              <TableCell className={styles.email()}>{member.email}</TableCell>
              <TableCell>{member.role}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </Card>
  );
}
