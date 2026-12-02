import { Card, CardDescription, CardHeader, CardPanel, CardTitle } from "@cutecode/ui/components/card";

export function CardThumbnail() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Snippet</CardTitle>
        <CardDescription>Saved 2 minutes ago.</CardDescription>
      </CardHeader>
      <CardPanel>Your snippet is ready to share.</CardPanel>
    </Card>
  );
}
