
# Button

A refined call-to-action element used throughout Haidy's Workspace. Rounded-full silhouette with soft rose primary and warm cream secondary tones.

## Props
- `variant`: `'primary' | 'secondary' | 'tertiary' | 'ghost'` — defaults to `'primary'`
- `size`: `'sm' | 'md' | 'lg'` — defaults to `'md'`
- `isLoading`: boolean — shows a spinner and disables the button
- `leftIcon` / `rightIcon`: ReactNode — optional icons
- All standard `<button>` props are supported

## Usage
```tsx
<Button variant="primary" onClick={handleSave}>Save changes</Button>
<Button variant="secondary">Cancel</Button>
<Button variant="tertiary" leftIcon={<PlusIcon className="w-4 h-4" />}>New item</Button>
```

## Guidance
- Use `primary` once per view for the main action.
- Pair `primary` + `secondary` in confirmation flows.
- Use `ghost` for low-emphasis actions inside menus or cards.
