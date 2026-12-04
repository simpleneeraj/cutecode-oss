# Common CuteUI mistakes

Each pair shows the wrong code first, then the fix.

## 1. asChild instead of render

```tsx
<DialogTrigger asChild>
  <Button>Open</Button>
</DialogTrigger>
```

```tsx
<DialogTrigger render={<Button />}>Open</DialogTrigger>
```

Base UI has no `asChild`. Pass the element to `render`.

## 2. Raw colors and bracket values

```tsx
<div className="rounded-[12px] border border-gray-200 bg-white p-4 text-[#666] shadow-md" />
```

```tsx
<div className="rounded-density-surface edge bg-card p-4 text-muted-foreground shadow-rest squircle" />
```

Tokens follow the style, palette, density and dark mode. Raw values break all four.

## 3. Mounting an overlay on a condition

```tsx
{isOpen && (
  <Dialog open>
    <DialogPopup>{content}</DialogPopup>
  </Dialog>
)}
```

```tsx
<Dialog onOpenChange={setIsOpen} open={isOpen}>
  <DialogPopup>{content}</DialogPopup>
</Dialog>
```

A conditional mount skips the exit animation and drops focus return. Keep the data on screen until `onOpenChangeComplete`.

## 4. Icon imports

```tsx
import { X } from "lucide-react";

<Button size="icon">
  <X size={16} />
</Button>
```

```tsx
import { CloseIcon } from "@solar-icons/react/linear/close";

<Button aria-label="Close" size="icon" type="button">
  <CloseIcon aria-hidden="true" />
</Button>
```

Solar only, one import per icon, sized by classes or by the parent part.

## 5. CSS keyframes for motion

```tsx
<span className="animate-spin" />
```

```tsx
<Spinner aria-hidden="true" />
```

For your own loops use `motion` with `useReducedMotion()`, so the loop stays still under Reduce Motion. No `@keyframes` and no `animate-*`.

## 6. Physical directions

```tsx
<Badge className="ml-2" />
<span className="absolute top-2 right-2" />
```

```tsx
<Badge className="ms-2" />
<span className="absolute top-2 end-2" />
```

Logical classes flip in right-to-left layouts.

## 7. A hand-made loading button

```tsx
<Button disabled={isSaving}>
  {isSaving ? <Spinner /> : "Save"}
</Button>
```

```tsx
<Button loading={isSaving} type="submit">
  Save
</Button>
```

`loading` keeps the label width, shows the spinner and sets `disabled`, `aria-disabled` and `aria-busy`.

## 8. space-y and group-hover

```tsx
<div className="group space-y-2">
  <Button />
  <span className="group-hover:text-foreground" />
</div>
```

```tsx
<div className="flex flex-col gap-2">
  <Button type="button">
    <span className="in-[[data-slot=button]:hover]:text-foreground" />
  </Button>
</div>
```

Use `gap-*` and target the parent by its `data-slot`.

## 9. A dialog form that wraps the header

```tsx
<DialogPopup>
  <Form>
    <DialogHeader>{title}</DialogHeader>
    <DialogPanel>{fields}</DialogPanel>
    <DialogFooter>{actions}</DialogFooter>
  </Form>
</DialogPopup>
```

```tsx
<DialogPopup>
  <DialogHeader>{title}</DialogHeader>
  <Form className="contents">
    <DialogPanel>{fields}</DialogPanel>
    <DialogFooter>{actions}</DialogFooter>
  </Form>
</DialogPopup>
```

`contents` keeps the popup's grid, so the panel scrolls and the footer stays put.

## 10. Fading a glass surface

```tsx
<motion.div animate={{ opacity: 1 }} className="glass" initial={{ opacity: 0 }} />
```

```tsx
<motion.div animate={{ y: 0 }} className="glass" initial={{ y: 8 }} />
```

Opacity on an element that holds glass makes it a backdrop root, and the blur paints wrong. Move transform only.

## 11. Editing a part to restyle one screen

Wrong: change the classes inside `components/ui/card.tsx` so one page gets a bigger card.

Right: pass `className` with tokens to that one `Card`, or pick a different `data-style` for the subtree. Edit the part file only when the change is right for every screen.

## 12. Labels on form controls

```tsx
<Checkbox id="terms" />
<Label htmlFor="terms">Accept the terms</Label>
```

```tsx
<Label>
  <Checkbox />
  Accept the terms
</Label>
```

Outside a `Field`, wrap the control in the standalone `Label`.

Inside a `Field`, use `FieldLabel`. The `Field` links the label and the description by id:

```tsx
<Field>
  <FieldLabel>
    <Switch />
    Weekly email
  </FieldLabel>
  <FieldDescription>A summary of your projects every Monday.</FieldDescription>
</Field>
```

For a settings row with an icon and a description, `FieldLabel` and `Switch` can be siblings. See "Settings row with a switch" in `composition.md`.

## 13. A pending action with no catch

```tsx
startSaving(async () => {
  await saveName(name);
});
```

```tsx
startSaving(async () => {
  try {
    await saveName(name);
    toastManager.add({ title: "Name saved", type: "success" });
  } catch {
    toastManager.add({ title: "Could not save the name", description: "Try again.", type: "error" });
  }
});
```

A failed action in a transition reaches the nearest error boundary and replaces the screen. Show the failure, and show success too.

## 14. A hint outside the Field

```tsx
<CardFooter>
  <span className="text-muted-foreground">Use 40 characters at most.</span>
</CardFooter>
```

```tsx
<Field name="name" validate={checkName}>
  <FieldLabel>Name</FieldLabel>
  <Input type="text" />
  <FieldDescription>Up to 40 characters.</FieldDescription>
  <FieldError />
</Field>
```

`FieldDescription` is linked to the input by `aria-describedby`. Word the hint and the error differently, so the same sentence never shows twice.
