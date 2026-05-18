
# Modal

Centered dialog overlay for confirmations, forms, and detail views. Locks page scroll, traps focus on the backdrop, and closes on `Esc`.

## Props
- `open`: boolean — required, controls visibility
- `onClose`: () => void — required, called from backdrop click, close button, and `Esc`
- `title`: string — heading at the top of the dialog
- `description`: string — supportive text below the title
- `size`: `'sm' | 'md' | 'lg'` — defaults to `'md'`
- `showClose`: boolean — defaults to `true`
- `footer`: ReactNode — action row pinned to the bottom
- `closeOnBackdrop`: boolean — defaults to `true`
- `children`: ReactNode — body content

## Usage
```tsx
<Modal
  open={open}
  onClose={() => setOpen(false)}
  title="Delete project?"
  footer={<><Button variant="ghost">Cancel</Button><Button>Delete</Button></>}
>
  This cannot be undone.
</Modal>
```
