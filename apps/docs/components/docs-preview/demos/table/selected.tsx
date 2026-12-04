import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@cutecode/ui/components/table";

export function TableSelected() {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Name</TableHead>
          <TableHead>Role</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        <TableRow>
          <TableCell>Maya Chen</TableCell>
          <TableCell>Owner</TableCell>
        </TableRow>
        <TableRow data-state="selected">
          <TableCell>Omar Haddad</TableCell>
          <TableCell>Admin</TableCell>
        </TableRow>
        <TableRow>
          <TableCell>Lena Fischer</TableCell>
          <TableCell>Member</TableCell>
        </TableRow>
      </TableBody>
    </Table>
  );
}
