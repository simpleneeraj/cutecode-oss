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
          <TableCell>Ada</TableCell>
          <TableCell>Engineer</TableCell>
        </TableRow>
        <TableRow data-state="selected">
          <TableCell>Grace</TableCell>
          <TableCell>Admiral</TableCell>
        </TableRow>
        <TableRow>
          <TableCell>Linus</TableCell>
          <TableCell>Maintainer</TableCell>
        </TableRow>
      </TableBody>
    </Table>
  );
}
