import { Button } from "@cutecode/ui/components/button";
import { Card, CardDescription, CardFooter, CardHeader, CardPanel, CardTitle } from "@cutecode/ui/components/card";

export function CardPreview() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Snippet</CardTitle>
        <CardDescription>Saved 2 minutes ago.</CardDescription>
      </CardHeader>
      <CardPanel>function greet(name) &#123; return name; &#125;</CardPanel>
      <CardFooter>
        <Button size="sm">Copy</Button>
      </CardFooter>
    </Card>
  );
}
